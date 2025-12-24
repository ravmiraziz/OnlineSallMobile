import { StyleSheet, Text, View } from "react-native";
import { InfoProvider } from "./src/context/InfoContext";
import Categories from "./src/pages/Category";
import { LanguageProvider } from "./src/context/LanguageContext";
import { ThemeProvider } from "./src/context/ThemeContext";

export default function App() {
  return (
    <InfoProvider>
      <LanguageProvider>
        <ThemeProvider>
          <Categories />
        </ThemeProvider>
      </LanguageProvider>
    </InfoProvider>
  );
}

const styles = StyleSheet.create({});
