import { useDispatch, useSelector } from 'react-redux';
import { setState, setField, resetState } from 'store/customizationSlice';

// Hook unificado que reemplaza el antiguo contexto ConfigContext.
// Expone la misma interfaz: { state, setState, setField, resetState }.
// Usa Redux Toolkit debajo para auditabilidad y persistencia centralizada.
export default function useConfig() {
  const dispatch = useDispatch();
  const state = useSelector((s) => s.customization);

  return {
    state,
    setState: (value) => dispatch(setState(value)),
    setField: (field, value) => dispatch(setField({ field, value })),
    resetState: () => dispatch(resetState())
  };
}
