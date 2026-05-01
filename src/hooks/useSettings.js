import { useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SETTINGS_KEY = 'mathwhiz_settings';

function getDefaultSettings() {
  return {
    language: 'en',
    soundEnabled: true,
    musicEnabled: true,
    playerName: ''
  };
}

export function useSettings() {
  const [settings, setSettings] = useState(getDefaultSettings());
  const [isLoaded, setIsLoaded] = useState(false);

  // ===== Load settings =====
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem(SETTINGS_KEY);
        
        if (saved) {
          setSettings({
            ...getDefaultSettings(),
            ...JSON.parse(saved)
          });
        }
      } catch (e) {
        console.error('Failed to load settings:', e);
      } finally {
        setIsLoaded(true);
      }
    };

    loadSettings();
  }, []);

  // ===== Save settings =====
  useEffect(() => {
    if (!isLoaded) return;

    const saveSettings = async () => {
      try {
        await AsyncStorage.setItem(
          SETTINGS_KEY,
          JSON.stringify(settings)
        );
      } catch (e) {
        console.error('Failed to save settings:', e);
      }
    };

    saveSettings();
  }, [settings, isLoaded]);

  // ===== Actions =====
  const setLanguage = useCallback((language) => {
    setSettings((prev) => ({ ...prev, language }));
  }, []);

  const setSoundEnabled = useCallback((enabled) => {
    setSettings((prev) => ({ ...prev, soundEnabled: enabled }));
  }, []);

  const toggleSound = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled
    }));
  }, []);

  const toggleMusic = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      musicEnabled: !prev.musicEnabled
    }));
  }, []);

  const setPlayerName = useCallback((name) => {
    setSettings((prev) => ({ ...prev, playerName: name }));
  }, []);

  return {
    // Values
    language: settings.language,
    playerName: settings.playerName,
    soundEnabled: settings.soundEnabled,
    musicEnabled: settings.musicEnabled,

    // Actions
    setLanguage,
    setSoundEnabled,
    toggleSound,
    toggleMusic,
    setPlayerName,

    // Extra
    settings,
    isLoaded // 👈 IMPORTANT (UI wait karanna use karanna)
  };
}