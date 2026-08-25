import sys
import os

AI_SERVICE_DIR = os.path.abspath(os.path.dirname(__file__))
ROOT_DIR = os.path.abspath(os.path.join(AI_SERVICE_DIR, ".."))
for p in [AI_SERVICE_DIR, ROOT_DIR]:
    if p not in sys.path:
        sys.path.insert(0, p)

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_auth_lifecycle():
    print("\n=== Testing AgroSathi Farmer Authentication & Profile Creation ===")

    # 1. Test Login with Unregistered Email (Expect 404 with Suggestion to Register)
    unregistered_email = "nonexistent_farmer@agrosathi.in"
    res = client.post("/auth/login", json={
        "email": unregistered_email,
        "password": "SecretPassword123"
    })
    assert res.status_code == 404
    print(f"[PASS] Unregistered Email Handled: {res.json()['detail']}")

    # 2. Test Farmer Registration
    test_email = "ramesh.sahoo@agrosathi.in"
    reg_payload = {
        "full_name": "Ramesh Chandra Sahoo",
        "email": test_email,
        "password": "FarmerPassword@2026",
        "phone": "+91 94371 88290",
        "state": "Odisha",
        "district": "Cuttack",
        "village": "Balisahi, Salepur",
        "primary_crop": "Rice (Swarna Sub-1)",
        "farm_size_acres": 3.5,
        "soil_type": "Alluvial Clay Loam",
        "irrigation_type": "Canal + Borewell",
        "farming_practice": "Regenerative / Natural",
        "kisan_id": "OD-CUT-2026-8819",
        "preferred_language": "or"
    }
    res_reg = client.post("/auth/register", json=reg_payload)
    if res_reg.status_code == 400 and "already registered" in res_reg.json()["detail"]:
        print(f"[INFO] Test farmer already in DB, proceeding with login")
    else:
        assert res_reg.status_code == 200
        data = res_reg.json()
        assert data["success"] is True
        assert "token" in data
        assert data["farmer"]["full_name"] == "Ramesh Chandra Sahoo"
        print(f"[PASS] Farmer Registration: Created farmer ID={data['farmer']['id']}, Token={data['token'][:15]}...")

    # 3. Test Login with Valid Credentials
    res_login = client.post("/auth/login", json={
        "email": test_email,
        "password": "FarmerPassword@2026"
    })
    assert res_login.status_code == 200
    login_data = res_login.json()
    assert login_data["success"] is True
    token = login_data["token"]
    print(f"[PASS] Farmer Login: Welcome message='{login_data['message']}'")

    # 4. Test Login with Wrong Password (Expect 401)
    res_wrong_pwd = client.post("/auth/login", json={
        "email": test_email,
        "password": "WrongPassword123"
    })
    assert res_wrong_pwd.status_code == 401
    print(f"[PASS] Invalid Password Handled: {res_wrong_pwd.json()['detail']}")

    # 5. Test Authenticated Profile Route /auth/me
    res_me = client.get("/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res_me.status_code == 200
    me_data = res_me.json()
    assert me_data["email"] == test_email
    assert me_data["district"] == "Cuttack"
    print(f"[PASS] Get Profile (/auth/me): Farmer={me_data['full_name']}, Crop={me_data['primary_crop']}, Acres={me_data['farm_size_acres']}")

    # 6. Test Profile Update
    res_update = client.put("/auth/profile", json={
        "farm_size_acres": 4.2,
        "village": "Salepur Block-A"
    }, headers={"Authorization": f"Bearer {token}"})
    assert res_update.status_code == 200
    assert res_update.json()["farm_size_acres"] == 4.2
    print(f"[PASS] Update Profile (/auth/profile): Updated Farm Size to 4.2 acres")

    print("=== All Farmer Authentication Tests Passed Successfully! ===\n")

if __name__ == "__main__":
    test_auth_lifecycle()
