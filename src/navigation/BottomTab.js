import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <View>
      <Text>BottomTab</Text>
    </View>
  );
};

export default BottomTab;

const styles = StyleSheet.create({});
