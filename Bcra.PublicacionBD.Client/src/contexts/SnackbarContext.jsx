import React, { createContext, useContext } from 'react';
import CustomSnackbar from '../utils/snackcustomer';

const SnackbarContext = createContext();

export const SnackbarProvider = ({ children }) => {
  const snackbarRef = React.useRef();

  const showSnackbar = (severity, message) => {
    snackbarRef.current.showSnackbar(severity, message);
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      <CustomSnackbar ref={snackbarRef} />
      {children}
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => {
  return useContext(SnackbarContext);
};
