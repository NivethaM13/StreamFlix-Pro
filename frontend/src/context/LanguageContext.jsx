import { createContext, useContext, useState, useEffect } from "react";

import en from "../i18n/en";
import ta from "../i18n/ta";
import hi from "../i18n/hi";
import te from "../i18n/te";
import ml from "../i18n/ml";

const LanguageContext = createContext();

const translations = {
  en,
  ta,
  hi,
  te,
  ml,
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = translations[language];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);