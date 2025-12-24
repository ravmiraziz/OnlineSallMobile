import { StyleSheet } from "react-native";
import { colors } from "./colors";

export const useThemeStyles = (theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors[theme].background,
    },
    text: {
      color: colors[theme].text,
    },
    card: {
      backgroundColor: colors[theme].card,
      padding: 16,
      borderRadius: 12,
    },
    button: {
      backgroundColor: colors[theme].primary,
      padding: 12,
      borderRadius: 8,
      alignItems: "center",
    },
  });
