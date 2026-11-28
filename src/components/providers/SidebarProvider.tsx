'use client';

import React, { createContext, useContext, useState } from 'react';

interface SidebarContextType {
  width: number;
  setWidth: (width: number) => void;
}

const SidebarContext = createContext<SidebarContextType>({
  width: 180, // Default sidebar width
  setWidth: () => {},
});

export const useSidebar = () => useContext(SidebarContext);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [width, setWidth] = useState(180); // Default sidebar width

  return (
    <SidebarContext.Provider value={{ width, setWidth }}>
      {children}
    </SidebarContext.Provider>
  );
} 