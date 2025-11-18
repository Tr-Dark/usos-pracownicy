import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export type FontSize = "small" | "normal" | "large";

export type PrefsContextType = {
  dark: boolean;
  setDark: (v: boolean) => void;
  fontSize: FontSize;
  setFontSize: (v: FontSize) => void;
};

const PrefsContext = createContext<PrefsContextType | undefined>(undefined);

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) {
    throw new Error("usePrefs must be used inside <PrefsProvider>");
  }
  return ctx;
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(true);
  const [fontSize, setFontSize] = useState<FontSize>("normal");

  return (
    <PrefsContext.Provider value={{ dark, setDark, fontSize, setFontSize }}>
      {children}
    </PrefsContext.Provider>
  );
}

// Допоміжна функція масштабування шрифта
export function scaleFont(base: number, mode: FontSize) {
  if (mode === "small") return Math.round(base * 0.9);
  if (mode === "large") return Math.round(base * 1.15);
  return base;
}
