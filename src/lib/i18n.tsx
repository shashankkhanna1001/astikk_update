import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "hi";

const dict: Record<"en" | "hi", Record<string, string>> = {
  en: {
    brand: "Astik",
    tagline: "Biometric Verification",
    home_h1: "Passwordless login,",
    home_h1b: "guarded by your fingerprint.",
    home_sub: "Astik replaces passwords with WebAuthn passkeys — secured by the biometric scanner already on your device. No SMS codes. No phishable secrets.",
    cta_signup: "Create account",
    cta_login: "Login with passkey",
    cta_repo: "View source",
    feat1_t: "True passkey auth",
    feat1_d: "FIDO2 / WebAuthn under the hood — no shared secrets ever leave your device.",
    feat2_t: "Biometric verification",
    feat2_d: "Uses Touch ID, Windows Hello, Android fingerprint, or hardware keys.",
    feat3_t: "Bilingual UI",
    feat3_d: "Switch between English and हिंदी anywhere in the app.",
    signup_title: "Create your account",
    signup_sub: "Step 1 of 2 — set credentials, then enroll your fingerprint.",
    login_title: "Welcome back",
    login_sub: "Authenticate with the passkey on this device.",
    username: "Username",
    password: "Password",
    userid: "User ID",
    userid_ph: "user_1719…",
    continue: "Continue",
    enrolling: "Enrolling fingerprint…",
    authing: "Authenticating…",
    register_pk: "Enroll fingerprint",
    have_account: "Already have an account?",
    no_account: "Need an account?",
    login: "Login",
    signup: "Sign up",
    dash_welcome: "Welcome back,",
    dash_session: "Active passkey session",
    dash_id: "User ID",
    dash_verified: "Biometric verified",
    dash_logout: "Sign out",
    dash_secured: "This session was opened with a passkey bound to this device.",
    copy: "Copy",
    copied: "Copied",
    lang_toggle: "हिंदी",
    pk_registered: "Passkey registered. You can now log in.",
    err_generic: "Something went wrong. Try again.",
  },
  hi: {
    brand: "आस्तिक",
    tagline: "बायोमेट्रिक सत्यापन",
    home_h1: "बिना पासवर्ड लॉगिन,",
    home_h1b: "आपकी फिंगरप्रिंट से सुरक्षित।",
    home_sub: "आस्तिक पासवर्ड की जगह WebAuthn पासकी का उपयोग करता है — आपके डिवाइस के बायोमेट्रिक स्कैनर से सुरक्षित। न SMS कोड, न चोरी होने वाले रहस्य।",
    cta_signup: "खाता बनाएँ",
    cta_login: "पासकी से लॉगिन",
    cta_repo: "स्रोत देखें",
    feat1_t: "वास्तविक पासकी",
    feat1_d: "FIDO2 / WebAuthn — कोई साझा रहस्य डिवाइस से बाहर नहीं जाता।",
    feat2_t: "बायोमेट्रिक सत्यापन",
    feat2_d: "Touch ID, Windows Hello, Android फिंगरप्रिंट या हार्डवेयर की।",
    feat3_t: "द्विभाषी UI",
    feat3_d: "अंग्रेज़ी और हिंदी के बीच कहीं भी स्विच करें।",
    signup_title: "अपना खाता बनाएँ",
    signup_sub: "चरण 1/2 — क्रेडेंशियल सेट करें, फिर फिंगरप्रिंट नामांकित करें।",
    login_title: "वापसी पर स्वागत है",
    login_sub: "इस डिवाइस की पासकी से प्रमाणीकरण करें।",
    username: "यूज़रनेम",
    password: "पासवर्ड",
    userid: "यूज़र आईडी",
    userid_ph: "user_1719…",
    continue: "जारी रखें",
    enrolling: "फिंगरप्रिंट नामांकन…",
    authing: "प्रमाणीकरण हो रहा है…",
    register_pk: "फिंगरप्रिंट नामांकित करें",
    have_account: "पहले से खाता है?",
    no_account: "खाता चाहिए?",
    login: "लॉगिन",
    signup: "साइन अप",
    dash_welcome: "वापसी पर स्वागत है,",
    dash_session: "सक्रिय पासकी सत्र",
    dash_id: "यूज़र आईडी",
    dash_verified: "बायोमेट्रिक सत्यापित",
    dash_logout: "साइन आउट",
    dash_secured: "यह सत्र इस डिवाइस की पासकी से खोला गया है।",
    copy: "कॉपी",
    copied: "कॉपी हो गया",
    lang_toggle: "English",
    pk_registered: "पासकी पंजीकृत। अब आप लॉगिन कर सकते हैं।",
    err_generic: "कुछ गलत हुआ। पुनः प्रयास करें।",
  },
};

export type Dict = (typeof dict)["en"];

const I18nContext = createContext<{ t: Dict; lang: Lang; setLang: (l: Lang) => void }>({
  t: dict.en,
  lang: "en",
  setLang: () => {},
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = (typeof localStorage !== "undefined" && (localStorage.getItem("astik_lang") as Lang)) || "en";
    setLangState(saved);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof localStorage !== "undefined") localStorage.setItem("astik_lang", l);
  };
  return <I18nContext.Provider value={{ t: dict[lang], lang, setLang }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
