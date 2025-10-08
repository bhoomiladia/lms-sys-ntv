import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { LMSProvider } from './src/context/LMSContext';
import AppNavigator from './src/navigation/AppNavigator';
import "./src/global.css";

export default function App() {
  return (
    <LMSProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <AppNavigator />
      </NavigationContainer>
    </LMSProvider>
  );
}