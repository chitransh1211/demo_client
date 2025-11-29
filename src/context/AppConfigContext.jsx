import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  getAppConfig,
  addAppConfig,
  updateAppConfig,
  deleteAppConfig
} from '../services/ecommerceServices/appConfig.service.js';

const AppConfigContext = createContext();

export const useAppConfig = () => {
  const ctx = useContext(AppConfigContext);
  if (!ctx) throw new Error("useAppConfig must be used within AppConfigProvider");
  return ctx;
};

export const AppConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initial fetch
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        console.log("API Fired")
        const data = await getAppConfig();
        console.log(data)
        setConfig(data.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  // Add Config
  const handleAddConfig = async (miniNavContent, logo, gridLayout, banner) => {
    try {
      const res = await addAppConfig(miniNavContent, logo, gridLayout, banner);
      setConfig(res.data);
      return res.data;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Update Config
  const handleUpdateConfig = async (id, miniNavContent, logo, gridLayout, banner) => {
    try {
      const res = await updateAppConfig(id, miniNavContent, logo, gridLayout, banner);
      setConfig(res.data);
      return res.data;
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  // Delete Config
  const handleDeleteConfig = async (id) => {
    try {
      await deleteAppConfig(id);
      setConfig(null);
    } catch (err) {
      setError(err);
      throw err;
    }
  };

  return (
    <AppConfigContext.Provider
      value={{
        config,
        loading,
        error,
        addConfig: handleAddConfig,
        updateConfig: handleUpdateConfig,
        deleteConfig: handleDeleteConfig,
      }}
    >
      {children}
    </AppConfigContext.Provider>
  );
};
