import { createSlice } from '@reduxjs/toolkit';
import config from 'config';

const LOCAL_STORAGE_KEY = 'bcra-config-template-js';

function loadInitial() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Validar campos esperados para evitar inyección o corrupción
      if (typeof parsed === 'object' && parsed !== null) {
        return { ...config, ...parsed }; // merge con defaults
      }
    }
  } catch (e) {
    // Silenciar y usar defaults
    console.warn('Config localStorage corrupta, usando defaults');
  }
  return { ...config };
}

const initialState = loadInitial();

const customizationSlice = createSlice({
  name: 'customization',
  initialState,
  reducers: {
    setState(_, action) {
      // Reemplaza completamente (merge con defaults por seguridad)
      return { ...config, ...action.payload };
    },
    setField(state, action) {
      const { field, value } = action.payload || {};
      if (field in state) {
        state[field] = value;
      }
    },
    resetState() {
      return { ...config };
    }
  }
});

export const { setState, setField, resetState } = customizationSlice.actions;
export default customizationSlice.reducer;
