'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
  Sprout,
  User,
  RefreshCw,
  HelpCircle,
  Clock,
  ShieldCheck,
  Bot,
  Lightbulb,
  Globe,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { LanguageCode } from '@/lib/types/agriculture';
import { RegionalPreset } from '@/lib/data/mockAgriData';
import { translations } from '@/lib/translations/agriTranslations';
import { LANGUAGE_METADATA, detectLanguageAndScript } from '@/lib/languageDetector';

interface VoiceAssistantViewProps {
  preset: RegionalPreset;
  currentLanguage: LanguageCode;
  onSpeak: (text: string, langCode?: LanguageCode) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  detectedLang?: {
    code: LanguageCode;
    name: string;
    nativeName: string;
    script?: string;
  };
  isFallback?: boolean;
}

const AVAILABLE_LANGUAGES: { code: LanguageCode | 'auto'; label: string; native: string }[] = [
  { code: 'auto', label: 'Auto-Detect', native: '✨ Auto' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'en', label: 'English', native: 'English' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
];

export const VoiceAssistantView: React.FC<VoiceAssistantViewProps> = ({
  preset,
  currentLanguage,
  onSpeak,
}) => {
  const t = translations[currentLanguage] || translations.en;
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef<number>(1);

  const [selectedLanguageMode, setSelectedLanguageMode] = useState<LanguageCode | 'auto'>('auto');
  const [inputQuery, setInputQuery] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Active language determination
  const effectiveLang: LanguageCode =
    selectedLanguageMode === 'auto' ? currentLanguage : selectedLanguageMode;

  const getWelcomeText = (lang: LanguageCode) => {
    switch (lang) {
      case 'or':
        return `ନମସ୍କାର ${preset.farmerName} ଆଜ୍ଞା! ମୁଁ ଏଗ୍ରୋସାଥୀ ଏଆଇ (AgroSathi AI) ଅଟେ। ଆପଣଙ୍କ ଜମି (${preset.district}, ${preset.primaryCrop}) ପାଇଁ ଜୈବିକ ଜୀବାମୃତ ଖତ, କୀଟ ନିୟନ୍ତ୍ରଣ, ଜଳସେଚନ କିମ୍ବା PM-KISAN ଯୋଜନା ବିଷୟରେ ଯେକୌଣସି ପ୍ରଶ୍ନ ଓଡ଼ିଆରେ ପଚାରନ୍ତୁ।`;
      case 'hi':
        return `नमस्ते ${preset.farmerName} जी! मैं एग्रोसाथी एआई हूँ। आपके खेत (${preset.district}, ${preset.primaryCrop}) के लिए जैविक जीवामृत, मौसम अलर्ट, कीट रोकथाम या PM-KISAN सरकारी योजनाओं के बारे में हिंदी में पूछें।`;
      case 'mr':
        return `नमस्कार ${preset.farmerName} जी! मी ॲग्रोसाथी AI आहे. आपल्या शेतासाठी (${preset.district}, ${preset.primaryCrop}) सेंद्रिय खते, कीड व्यवस्थापन किंवा हवामान अंदाजाबाबत मराठीत विचारा.`;
      case 'te':
        return `నమస్కారం ${preset.farmerName} గారు! నేను అగ్రోసాథీ AI. మీ పొలం (${preset.district}, ${preset.primaryCrop}) కోసం జీవామృతం, తెగుళ్ల నివారణ లేదా ప్రభుత్వ పథకాల గురించి తెలుగులో అడగండి.`;
      case 'bn':
        return `নমস্কার ${preset.farmerName} মহাশয়! আমি এগ্রোসাথী AI। আপনার জমি (${preset.district}, ${preset.primaryCrop}) সংক্রান্ত যেকোনো প্রশ্ন বাংলায় জিজ্ঞাসা করুন।`;
      case 'ta':
        return `வணக்கம் ${preset.farmerName}! நான் அக்ரோசாதி AI. உங்கள் பயிர் (${preset.district}, ${preset.primaryCrop}) பாதுகாப்பு மற்றும் இயற்கை உரங்கள் பற்றி தமிழில் கேளுங்கள்.`;
      case 'pa':
        return `ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ ${preset.farmerName} ਜੀ! ਮੈਂ ਐਗਰੋਸਾਥੀ AI ਹਾਂ। ਆਪਣੀ ਫਸਲ (${preset.district}, ${preset.primaryCrop}) ਲਈ ਕੁਦਰਤੀ ਖਾਦ, ਕੀੜੇ-ਮਕੌੜੇ ਜਾਂ ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਬਾਰੇ ਪੰਜਾਬੀ ਵਿੱਚ ਪੁੱਛੋ।`;
      default:
        return `Namaste ${preset.farmerName}! I am AgroSathi AI. How can I assist you with your ${preset.primaryCrop} crop in ${preset.district} today? You can ask me in Odia, Hindi, English, Marathi, Telugu, Bengali, Tamil, or Punjabi about pest remedies, Jeevamrutha preparation, weather precautions, or government schemes.`;
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      role: 'assistant',
      text: getWelcomeText(effectiveLang),
      timestamp: 'Just now',
      detectedLang: {
        code: effectiveLang,
        name: LANGUAGE_METADATA[effectiveLang]?.name || 'English',
        nativeName: LANGUAGE_METADATA[effectiveLang]?.nativeName || 'English',
      },
    },
  ]);

  const handleLanguageChange = (newMode: LanguageCode | 'auto') => {
    setSelectedLanguageMode(newMode);
    const newEffective: LanguageCode = newMode === 'auto' ? currentLanguage : newMode;
    // If only initial welcome message is present, refresh it in the new language
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'msg-welcome') {
        return [
          {
            id: 'msg-welcome',
            role: 'assistant',
            text: getWelcomeText(newEffective),
            timestamp: 'Just now',
            detectedLang: {
              code: newEffective,
              name: LANGUAGE_METADATA[newEffective]?.name || 'English',
              nativeName: LANGUAGE_METADATA[newEffective]?.nativeName || 'English',
            },
          },
        ];
      }
      return prev;
    });
  };

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Speech Recognition Handling (Web Speech API)
  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.continuous = false;
      recognition.interimResults = false;

      const langMap: Record<LanguageCode, string> = {
        en: 'en-IN',
        hi: 'hi-IN',
        or: 'or-IN', // Odia Speech Recognition
        mr: 'mr-IN', // Marathi
        te: 'te-IN', // Telugu
        bn: 'bn-IN', // Bengali
        ta: 'ta-IN', // Tamil
        pa: 'pa-IN', // Punjabi
      };
      
      recognition.lang = langMap[effectiveLang] || 'hi-IN';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputQuery(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      try {
        recognition.start();
      } catch (err) {
        console.error('Speech recognition start error:', err);
        setIsListening(false);
      }
    } else {
      alert('Voice speech recognition is not supported in this browser. Please type your query in your language.');
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const currentCounter = msgCounterRef.current++;
    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Client-side quick preview detection for UI responsiveness
    const localDetection = detectLanguageAndScript(query, effectiveLang);

    const userMsg: ChatMessage = {
      id: `user-${currentCounter}`,
      role: 'user',
      text: query,
      timestamp: timeString,
      detectedLang: {
        code: localDetection.code,
        name: localDetection.name,
        nativeName: localDetection.nativeName,
        script: localDetection.script,
      },
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: messages.slice(-4),
          farmerProfile: {
            name: preset.farmerName,
            location: { state: preset.state, district: preset.district },
            primaryCrop: preset.primaryCrop,
            soilData: preset.soilData,
            satelliteData: preset.satelliteData,
            weatherData: preset.weatherData,
          },
          language: selectedLanguageMode === 'auto' ? localDetection.code : selectedLanguageMode,
        }),
      });

      const json = await res.json();
      if (json.success && json.data?.reply) {
        const botMsg: ChatMessage = {
          id: `bot-${msgCounterRef.current++}`,
          role: 'assistant',
          text: json.data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          detectedLang: json.data.detectedLanguage,
          isFallback: json.data.isKnowledgeBaseFallback,
        };
        setMessages((prev) => [...prev, botMsg]);
        onSpeak(json.data.reply, json.data.detectedLanguage?.code);
      } else {
        throw new Error(json.error || 'Failed to get answer');
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `err-${msgCounterRef.current++}`,
        role: 'assistant',
        text:
          effectiveLang === 'or'
            ? 'କ୍ଷମା କରିବେ, ସର୍ଭର ସଂଯୋଗରେ ସାମୟିକ ସମସ୍ୟା ଦେଖାଦେଇଛି। ଦୟାକରି ଆଉଥରେ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ।'
            : effectiveLang === 'hi'
            ? 'क्षमा करें, सर्वर से संपर्क करने में समस्या हुई। कृपया अपना प्रश्न दोबारा पूछें।'
            : 'I encountered a temporary connection issue. Please ask your agricultural question again.',
        timestamp: 'Just now',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Localized suggested chips based on active/selected language
  const getQuickQuestions = (lang: LanguageCode) => {
    switch (lang) {
      case 'or':
        return [
          { label: '🌿 ଜୈବିକ ଜୀବାମୃତ ତିଆରି ବିଧି', query: 'ଘରେ ଜୈବିକ ଜୀବାମୃତ କିପରି ତିଆରି କରିବି ସବିଶେଷ ଜଣାନ୍ତୁ?' },
          { label: '💧 ଆଜି ପାଣି ଦେବା ଉଚିତ କି?', query: 'ଆମ ଅଞ୍ଚଳର ପାଣିପାଗ ଏବଂ ମାଟି ଆର୍ଦ୍ରତା ଦେଖି ଆଜି ଜଳସେଚନ କରିବା ଠିକ୍ ହେବ କି?' },
          { label: '📜 PM-KISAN ଓ ଫସଲ ବୀମା', query: 'PM-KISAN ଯୋଜନାରେ ₹୬,୦୦୦ ଏବଂ ଫସଲ ବୀମା (PMFBY) ପାଇଁ କିପରି ଆବେଦନ କରିବି?' },
          { label: '🐛 ପତ୍ର ହଳଦିଆ ଓ ପୋକ ନିୟନ୍ତ୍ରଣ', query: 'ଧାନ ଫସଲରେ ପତ୍ର ହଳଦିଆ ପଡ଼ିବା ଏବଂ ପୋକ ଲାଗିଲେ ପ୍ରାକୃତିକ ନିମ୍ବ ତେଲ ଓ ଘୋଳଦହି ସ୍ପ୍ରେ କିପରି କରିବି?' },
        ];
      case 'hi':
        return [
          { label: '🌿 जैविक जीवामृत कैसे बनाएं?', query: 'घर पर 1 एकड़ हेतु जैविक जीवामृत बनाने की आसान विधि क्या है?' },
          { label: '💧 क्या आज सिंचाई करें?', query: 'मौसम पूर्वानुमान और मिट्टी नमी के आधार पर क्या आज खेत में पानी लगाना चाहिए?' },
          { label: '📜 PM-KISAN व फसल बीमा', query: 'PM-KISAN ₹6000 सहायता व प्रधानमंत्री फसल बीमा योजना (PMFBY) में आवेदन कैसे करें?' },
          { label: '🐛 पत्तियों का पीलापन व कीट रोकथाम', query: 'फसल में पत्तियों के पीलेपन और कीटों के लिए नीम तेल व छाछ का प्राकृतिक छिड़काव कैसे करें?' },
        ];
      case 'mr':
        return [
          { label: '🌿 जीवामृत कसे तयार करावे?', query: 'शेतासाठी सेंद्रिय जीवामृत घरच्या घरी कसे बनवावे?' },
          { label: '💧 आज पाणी द्यावे का?', query: 'हवामान अंदाज पाहून पिकाला आज पाणी देणे योग्य राहील का?' },
          { label: '📜 पीएम किसान योजना', query: 'पीएम किसान आणि पीक विमा योजनेसाठी अर्ज कसा करावा?' },
        ];
      case 'te':
        return [
          { label: '🌿 సేంద్రీయ జీవామృతం తయారీ', query: 'సేంద్రీయ జీవామృతం ఇంట్లోనే ఎలా తయారు చేయాలి?' },
          { label: '💧 ఈరోజు నీరు పెట్టవచ్చా?', query: 'వాతావరణ సూచన ప్రకారం ఈరోజు పొలానికి నీరు పెట్టవచ్చా?' },
          { label: '📜 పీఎం-కిసాన్ పథకం', query: 'పీఎం-కిసాన్ మరియు పంట బీమా ఎలా దరఖాస్తు చేసుకోవాలి?' },
        ];
      default:
        return [
          { label: '🌿 How to make organic Jeevamrutha?', query: 'How do I prepare organic Jeevamrutha bio-fertilizer at home step-by-step?' },
          { label: '💧 Should I irrigate today?', query: 'Based on the satellite moisture and weather forecast, should I irrigate my field today?' },
          { label: '📜 How to apply for PM-KISAN / PMFBY?', query: 'How can a small farmer register for PM-KISAN and Pradhan Mantri Fasal Bima Yojana (PMFBY)?' },
          { label: '🐛 Natural pesticide for leaf blast/thrips', query: 'What is the natural organic spray formula using Neem and buttermilk for fungal leaf spots and thrips?' },
        ];
    }
  };

  const quickQuestions = getQuickQuestions(effectiveLang);

  return (
    <div id="voice-assistant-tab" className="space-y-4">
      {/* Assistant Header */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-700 p-0.5 shadow flex items-center justify-center">
            <div className="w-full h-full bg-emerald-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-stone-900">
                AgroSathi Multilingual Agri-Bot & Voice Advisor
              </h2>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                AI Active
              </span>
            </div>
            <p className="text-xs text-stone-500">
              Automatic Indian Language Detection • Odia (ଓଡ଼ିଆ), Hindi (हिंदी), Marathi, Telugu, Bengali, Tamil, Punjabi & English
            </p>
          </div>
        </div>

        {/* Language Selector Pill Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none bg-stone-50 p-1.5 rounded-xl border border-stone-200">
          <Globe className="w-3.5 h-3.5 text-stone-400 ml-1 shrink-0" />
          <span className="text-[11px] font-semibold text-stone-500 shrink-0 mr-1">Language:</span>
          {AVAILABLE_LANGUAGES.map((lang) => {
            const isSelected = selectedLanguageMode === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`text-[11px] px-2.5 py-1 rounded-lg font-medium shrink-0 transition-all ${
                  isSelected
                    ? 'bg-emerald-700 text-white shadow-2xs font-semibold'
                    : 'bg-white text-stone-700 hover:bg-stone-200/70 border border-stone-200'
                }`}
              >
                {lang.native}
              </button>
            );
          })}
        </div>
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Quick Topics ({LANGUAGE_METADATA[effectiveLang]?.nativeName}):
        </span>
        {quickQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q.query)}
            className="text-xs bg-white hover:bg-emerald-50 text-stone-700 hover:text-emerald-900 border border-stone-200 hover:border-emerald-300 px-3 py-1.5 rounded-xl font-medium shrink-0 transition-all shadow-2xs"
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Main Conversation Window */}
      <div className="bg-stone-50 rounded-2xl border border-stone-200 p-4 h-[440px] overflow-y-auto flex flex-col space-y-3.5 shadow-inner">
        {messages.map((msg) => {
          const isBot = msg.role === 'assistant';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 max-w-[90%] sm:max-w-[82%] ${
                isBot ? 'self-start' : 'self-end flex-row-reverse'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                  isBot ? 'bg-emerald-900 text-emerald-300' : 'bg-stone-800 text-white'
                }`}
              >
                {isBot ? <Sprout className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              <div
                className={`rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-2xs space-y-2 ${
                  isBot
                    ? 'bg-white text-stone-800 border border-stone-200/80 rounded-tl-sm'
                    : 'bg-emerald-700 text-white rounded-tr-sm'
                }`}
              >
                {/* Language Recognition Badge */}
                {msg.detectedLang && (
                  <div className="flex items-center gap-1.5 pb-1 border-b border-stone-100 text-[10px]">
                    <span
                      className={`font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        isBot
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-emerald-800/80 text-emerald-100'
                      }`}
                    >
                      <Globe className="w-2.5 h-2.5" />
                      {msg.detectedLang.nativeName} ({msg.detectedLang.name})
                    </span>
                    {msg.detectedLang.script && (
                      <span className={`text-[9px] ${isBot ? 'text-stone-400' : 'text-emerald-200'}`}>
                        • {msg.detectedLang.script}
                      </span>
                    )}
                  </div>
                )}

                <p className="whitespace-pre-wrap">{msg.text}</p>

                <div className="flex items-center justify-between gap-3 pt-1 text-[10px] opacity-75">
                  <span>{msg.timestamp}</span>
                  {isBot && (
                    <button
                      onClick={() => onSpeak(msg.text, msg.detectedLang?.code)}
                      className="hover:text-emerald-600 transition-colors p-1 rounded-md hover:bg-stone-100 flex items-center gap-1 text-[11px] font-medium"
                      title="Read aloud in native language"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Listen</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="self-start flex items-center gap-2.5 bg-white border border-stone-200 rounded-2xl p-3.5 shadow-2xs">
            <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
            <span className="text-xs text-stone-600 font-medium">
              AgroSathi is analyzing in {LANGUAGE_METADATA[effectiveLang]?.nativeName || 'your language'} using ICAR & field telemetry...
            </span>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Input Box Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="bg-white rounded-2xl border border-stone-300 p-2 shadow-sm flex items-center gap-2"
      >
        <button
          type="button"
          onClick={toggleListening}
          className={`p-2.5 rounded-xl transition-all ${
            isListening
              ? 'bg-red-600 text-white animate-pulse shadow-md shadow-red-500/30'
              : 'bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-700'
          }`}
          title={
            isListening
              ? 'Listening... click to stop'
              : `Click to Speak in ${LANGUAGE_METADATA[effectiveLang]?.nativeName || 'your language'}`
          }
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder={
            isListening
              ? `Listening in ${LANGUAGE_METADATA[effectiveLang]?.nativeName || 'Indian Language'}... speak now`
              : effectiveLang === 'or'
              ? 'ଓଡ଼ିଆରେ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ (ଯଥା: ଧାନରେ ପୋକ ଲାଗିଲେ କଣ କରିବି? କିମ୍ବା ଜୀବାମୃତ କିପରି ବନେଇବି?)'
              : effectiveLang === 'hi'
              ? 'हिंदी में पूछें (जैसे: धान में पत्तियां पीली होने पर क्या करें? या जीवामृत कैसे बनाएं?)'
              : 'Ask a question in Odia, Hindi, English, Marathi, Telugu, Tamil, Bengali, Punjabi...'
          }
          className="flex-1 bg-transparent px-2 py-2 text-xs sm:text-sm text-stone-900 focus:outline-none placeholder:text-stone-400"
        />

        <button
          type="submit"
          disabled={!inputQuery.trim() || isLoading}
          className={`p-2.5 rounded-xl transition-all ${
            inputQuery.trim() && !isLoading
              ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
              : 'bg-stone-100 text-stone-400 cursor-not-allowed'
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};
