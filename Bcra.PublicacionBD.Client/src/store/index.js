import { configureStore } from '@reduxjs/toolkit';
import loading from './loadingSlice';
import customization from './customizationSlice';

const store = configureStore({
  reducer: {
    loading,
    customization
  }
});

// Persist customization to localStorage safely
store.subscribe(() => {
  try {
    const { customization } = store.getState();
    localStorage.setItem('bcra-config-template-js', JSON.stringify(customization));
  } catch (e) {
    // Silenciar escritura fallida (modo privado / storage bloqueado)
  }
});

export default store;
