import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchSiteSettings } from '../services/settingsService';
import { DEFAULT_SITE_SETTINGS } from '../utils/constants';

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const data = await fetchSiteSettings();
      setSettings({ ...DEFAULT_SITE_SETTINGS, ...data });
    } catch (error) {
      console.warn('Error loading website settings:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SettingsContext.Provider value={{ settings, setSettings, loading, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettingsContext = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettingsContext must be used within a SettingsProvider');
  }
  return ctx;
};
