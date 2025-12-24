import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { translations } from "../translations/index";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("uz");

  // 🔹 App ochilganda saqlangan tilni o‘qish
  useEffect(() => {
    const loadLang = async () => {
      const savedLang = await AsyncStorage.getItem("lang");
      if (savedLang) setLang(savedLang);
    };
    loadLang();
  }, []);

  // 🔹 Tarjima funksiyasi
  const t = (key) => translations[lang]?.[key] || key;

  // 🔹 Tilni qo‘lda o‘zgartirish
  const changeLanguage = async (lng) => {
    setLang(lng);
    await AsyncStorage.setItem("lang", lng);
  };

  return (
    <LanguageContext.Provider value={{ lang, t, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
