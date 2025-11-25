import "../global.css";
import { Slot } from "expo-router";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import WelcomeScreen from "./WelcomeScreen";

export default function RootLayout() {
  const [firstLaunch, setFirstLaunch] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkLaunch() {
      const hasSeen = await AsyncStorage.getItem("hasSeenWelcome");
      setFirstLaunch(hasSeen === null);
    }
    checkLaunch();
  }, []);

  const handleContinue = async () => {
    await AsyncStorage.setItem("hasSeenWelcome", "true");
    setFirstLaunch(false);
  };

  if (firstLaunch === null) return null;

  return firstLaunch ? (
    <WelcomeScreen onContinue={handleContinue} />
  ) : (
    <Slot /> 
    // <WelcomeScreen onContinue={handleContinue} />  // ✅ IMPORTANT!
  );
}
