'use client';

import { createContext, useContext, ReactNode } from 'react';

const ClickSoundContext = createContext<{
  playSound: (type?: string) => void;
}>({
  playSound: () => {},
});

export function ClickSoundProvider({ children }: { children: ReactNode }) {
  const playSound = () => {};

  return (
    <ClickSoundContext.Provider value={{ playSound }}>
      {children}
    </ClickSoundContext.Provider>
  );
}

export function useClickSound() {
  return useContext(ClickSoundContext);
}
