'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SidebarContextType {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
  setCollapsed: (collapsed: boolean) => void;
  closeMobileSidebar: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    // Return a default context if not within provider (for public pages)
    return {
      isCollapsed: false,
      isMobileOpen: false,
      toggleSidebar: () => {},
      toggleMobileSidebar: () => {},
      setCollapsed: () => {},
      closeMobileSidebar: () => {},
    };
  }
  return context;
};

interface SidebarProviderProps {
  children: ReactNode;
}

export function SidebarProvider({ children }: SidebarProviderProps) {
  // Always start with default value to avoid hydration mismatch
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Set mounted flag and load from localStorage after hydration
  useEffect(() => {
    setIsMounted(true);
    // Load sidebar state from localStorage only after mount (client-side only)
    const savedState = localStorage.getItem('sidebarCollapsed');
    if (savedState !== null) {
      try {
        const parsed = JSON.parse(savedState);
        setIsCollapsed(parsed);
      } catch {
        // Invalid JSON, use default
      }
    }
  }, []);

  // Save sidebar state to localStorage when it changes (only after mount)
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('sidebarCollapsed', JSON.stringify(isCollapsed));
    }
  }, [isCollapsed, isMounted]);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const closeMobileSidebar = () => {
    setIsMobileOpen(false);
  };

  const setCollapsed = (collapsed: boolean) => {
    setIsCollapsed(collapsed);
  };

  return (
    <SidebarContext.Provider value={{ 
      isCollapsed, 
      isMobileOpen,
      toggleSidebar, 
      toggleMobileSidebar,
      setCollapsed,
      closeMobileSidebar,
    }}>
      {children}
    </SidebarContext.Provider>
  );
}

