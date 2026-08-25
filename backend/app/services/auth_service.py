import os
import sqlite3
import hashlib
import secrets
import uuid
from datetime import datetime
from typing import Optional, Tuple
from app.schemas.auth import (
    FarmerRegisterRequest,
    FarmerLoginRequest,
    FarmerProfileResponse,
    AuthResponse,
    UpdateProfileRequest,
)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DB_PATH = os.path.join(BASE_DIR, "agrosathi.db")

class AuthService:
    def __init__(self, db_path: str = DB_PATH):
        self.db_path = db_path
        self._init_db()

    def _get_connection(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_db(self):
        """Create farmers table and sessions table if they don't exist."""
        with self._get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS farmers (
                    id TEXT PRIMARY KEY,
                    full_name TEXT NOT NULL,
                    email TEXT UNIQUE NOT NULL,
                    phone TEXT,
                    password_hash TEXT NOT NULL,
                    salt TEXT NOT NULL,
                    state TEXT NOT NULL,
                    district TEXT NOT NULL,
                    village TEXT,
                    primary_crop TEXT NOT NULL,
                    farm_size_acres REAL NOT NULL,
                    soil_type TEXT,
                    irrigation_type TEXT,
                    farming_practice TEXT,
                    kisan_id TEXT,
                    preferred_language TEXT DEFAULT 'en',
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
            """)
            cursor.execute("""
                CREATE TABLE IF NOT EXISTS sessions (
                    token TEXT PRIMARY KEY,
                    farmer_id TEXT NOT NULL,
                    created_at TEXT NOT NULL,
                    FOREIGN KEY (farmer_id) REFERENCES farmers (id) ON DELETE CASCADE
                )
            """)
            conn.commit()

    def _hash_password(self, password: str, salt: Optional[str] = None) -> Tuple[str, str]:
        """Hash a password using PBKDF2 with SHA-256 and unique salt."""
        if not salt:
            salt = secrets.token_hex(16)
        pwd_hash = hashlib.pbkdf2_hmac(
            "sha256",
            password.encode("utf-8"),
            salt.encode("utf-8"),
            100000
        ).hex()
        return pwd_hash, salt

    def _verify_password(self, password: str, stored_hash: str, salt: str) -> bool:
        computed_hash, _ = self._hash_password(password, salt)
        return secrets.compare_digest(computed_hash, stored_hash)

    def _row_to_profile(self, row: sqlite3.Row) -> FarmerProfileResponse:
        return FarmerProfileResponse(
            id=row["id"],
            full_name=row["full_name"],
            email=row["email"],
            phone=row["phone"],
            state=row["state"],
            district=row["district"],
            village=row["village"],
            primary_crop=row["primary_crop"],
            farm_size_acres=float(row["farm_size_acres"]),
            soil_type=row["soil_type"],
            irrigation_type=row["irrigation_type"],
            farming_practice=row["farming_practice"],
            kisan_id=row["kisan_id"],
            preferred_language=row["preferred_language"] or "en",
            created_at=row["created_at"],
        )

    def register(self, req: FarmerRegisterRequest) -> AuthResponse:
        email = req.email.strip().lower()

        with self._get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT id FROM farmers WHERE email = ?", (email,))
            existing = cursor.fetchone()
            if existing:
                return AuthResponse(
                    success=False,
                    message="An account with this email is already registered. Please login instead.",
                    suggest_register=False
                )

            farmer_id = f"farmer_{uuid.uuid4().hex[:12]}"
            pwd_hash, salt = self._hash_password(req.password)
            now = datetime.utcnow().isoformat()

            cursor.execute("""
                INSERT INTO farmers (
                    id, full_name, email, phone, password_hash, salt,
                    state, district, village, primary_crop, farm_size_acres,
                    soil_type, irrigation_type, farming_practice, kisan_id,
                    preferred_language, created_at, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                farmer_id, req.full_name.strip(), email, req.phone,
                pwd_hash, salt, req.state, req.district, req.village or "",
                req.primary_crop, req.farm_size_acres, req.soil_type,
                req.irrigation_type, req.farming_practice, req.kisan_id,
                req.preferred_language or "en", now, now
            ))

            token = f"agro_tok_{secrets.token_urlsafe(32)}"
            cursor.execute("INSERT INTO sessions (token, farmer_id, created_at) VALUES (?, ?, ?)", (token, farmer_id, now))
            conn.commit()

            cursor.execute("SELECT * FROM farmers WHERE id = ?", (farmer_id,))
            created_farmer = cursor.fetchone()

            return AuthResponse(
                success=True,
                message=f"Welcome to AgroSathi, {req.full_name}! Your farmer profile has been created.",
                token=token,
                farmer=self._row_to_profile(created_farmer)
            )

    def login(self, req: FarmerLoginRequest) -> AuthResponse:
        email = req.email.strip().lower()

        with self._get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT * FROM farmers WHERE email = ?", (email,))
            farmer = cursor.fetchone()

            if not farmer:
                return AuthResponse(
                    success=False,
                    message=f"No account found for '{email}'. Please create your farmer profile first.",
                    suggest_register=True
                )

            if not self._verify_password(req.password, farmer["password_hash"], farmer["salt"]):
                return AuthResponse(
                    success=False,
                    message="Incorrect password. Please verify and try again.",
                    suggest_register=False
                )

            now = datetime.utcnow().isoformat()
            token = f"agro_tok_{secrets.token_urlsafe(32)}"
            cursor.execute("INSERT INTO sessions (token, farmer_id, created_at) VALUES (?, ?, ?)", (token, farmer["id"], now))
            conn.commit()

            return AuthResponse(
                success=True,
                message=f"Welcome back, {farmer['full_name']}!",
                token=token,
                farmer=self._row_to_profile(farmer)
            )

    def get_current_farmer(self, token: str) -> Optional[FarmerProfileResponse]:
        with self._get_connection() as conn:
            cursor = conn.cursor()
            cursor.execute("""
                SELECT f.* FROM farmers f
                JOIN sessions s ON f.id = s.farmer_id
                WHERE s.token = ?
            """, (token,))
            farmer = cursor.fetchone()
            if farmer:
                return self._row_to_profile(farmer)
            return None

    def update_profile(self, farmer_id: str, req: UpdateProfileRequest) -> Optional[FarmerProfileResponse]:
        updates = []
        values = []

        fields = [
            ("full_name", req.full_name),
            ("phone", req.phone),
            ("state", req.state),
            ("district", req.district),
            ("village", req.village),
            ("primary_crop", req.primary_crop),
            ("farm_size_acres", req.farm_size_acres),
            ("soil_type", req.soil_type),
            ("irrigation_type", req.irrigation_type),
            ("farming_practice", req.farming_practice),
            ("kisan_id", req.kisan_id),
            ("preferred_language", req.preferred_language),
        ]

        for field, val in fields:
            if val is not None:
                updates.append(f"{field} = ?")
                values.append(val)

        if not updates:
            with self._get_connection() as conn:
                cursor = conn.cursor()
                cursor.execute("SELECT * FROM farmers WHERE id = ?", (farmer_id,))
                row = cursor.fetchone()
                return self._row_to_profile(row) if row else None

        updates.append("updated_at = ?")
        values.append(datetime.utcnow().isoformat())
        values.append(farmer_id)

        with self._get_connection() as conn:
            cursor = conn.cursor()
            query = f"UPDATE farmers SET {', '.join(updates)} WHERE id = ?"
            cursor.execute(query, tuple(values))
            conn.commit()

            cursor.execute("SELECT * FROM farmers WHERE id = ?", (farmer_id,))
            updated = cursor.fetchone()
            if updated:
                return self._row_to_profile(updated)
            return None

auth_service = AuthService()
