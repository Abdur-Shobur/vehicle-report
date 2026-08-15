"use client";

import { playUiSound, type UiSoundType } from "@/lib/ui-sounds";
import * as React from "react";

const STORAGE_KEY = "db-sound-settings";

export type SoundSettings = {
  enabled: boolean;
  volume: number;
};

const defaultSoundSettings: SoundSettings = {
  enabled: true,
  volume: 70,
};

type SoundContextValue = {
  settings: SoundSettings;
  updateSettings: (updates: Partial<SoundSettings>) => void;
  playCreate: () => void;
  playUpdate: () => void;
  playDelete: () => void;
  playError: () => void;
  previewSound: (type: UiSoundType) => void;
};

const SoundContext = React.createContext<SoundContextValue | null>(null);

function loadSettings(): SoundSettings {
  if (typeof window === "undefined") return defaultSoundSettings;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultSoundSettings;
    return { ...defaultSoundSettings, ...JSON.parse(stored) };
  } catch {
    return defaultSoundSettings;
  }
}

export function useSound() {
  const context = React.useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within SoundProvider");
  }
  return context;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = React.useState<SoundSettings>(defaultSoundSettings);

  React.useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const updateSettings = React.useCallback((updates: Partial<SoundSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const getVolume = React.useCallback(() => settings.volume / 100, [settings.volume]);

  const play = React.useCallback(
    (type: UiSoundType) => {
      if (!settings.enabled) return;
      playUiSound(type, getVolume());
    },
    [settings.enabled, getVolume]
  );

  const previewSound = React.useCallback(
    (type: UiSoundType) => {
      playUiSound(type, getVolume());
    },
    [getVolume]
  );

  const value = React.useMemo(
    () => ({
      settings,
      updateSettings,
      playCreate: () => play("create"),
      playUpdate: () => play("update"),
      playDelete: () => play("delete"),
      playError: () => play("error"),
      previewSound,
    }),
    [settings, updateSettings, play, previewSound]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}
