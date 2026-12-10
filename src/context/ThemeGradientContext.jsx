import React, { createContext, useState } from 'react';

const DEFAULT_COLORS = {
  primary: '#0F4C75',
  secondary: '#3282B8',
};

export const ThemeGradientContext = createContext({
  currentColors: DEFAULT_COLORS,
  previousColors: DEFAULT_COLORS,
  updateCurrentColors: () => {},
  updatePreviousColors: () => {},
});

/**
 * Proveedor de contexto que mantiene los colores actuales y anteriores
 * para animar el cambio de degradado del fondo sin cortes bruscos.
 */
export function ThemeGradientProvider({ children }) {
  const [currentColors, setCurrentColors] = useState(DEFAULT_COLORS);
  const [previousColors, setPreviousColors] = useState(DEFAULT_COLORS);

  const updateCurrentColors = (newColors) => {
    setCurrentColors(newColors);
  };

  const updatePreviousColors = (newColors) => {
    setPreviousColors(newColors);
  };

  return (
    <ThemeGradientContext.Provider
      value={{
        currentColors,
        previousColors,
        updateCurrentColors,
        updatePreviousColors,
      }}
    >
      {children}
    </ThemeGradientContext.Provider>
  );
}
