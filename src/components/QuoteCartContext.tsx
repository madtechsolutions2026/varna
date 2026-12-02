"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface QuoteItem {
  id: string;
  name: string;
  casNumber: string;
  slug: string;
}

interface QuoteContextValue {
  items: QuoteItem[];
  addItem: (item: QuoteItem) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
  hasItem: (id: string) => boolean;
}

const STORAGE_KEY = "varna_chems_quote_list_v1";

const QuoteCartContext = createContext<QuoteContextValue>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  clearItems: () => {},
  hasItem: () => false,
});

export function QuoteCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = (item: QuoteItem) => {
    setItems((prev) => (prev.some((p) => p.id === item.id) ? prev : [...prev, item]));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const clearItems = () => setItems([]);

  const hasItem = (id: string) => items.some((p) => p.id === id);

  return (
    <QuoteCartContext.Provider value={{ items, addItem, removeItem, clearItems, hasItem }}>
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  return useContext(QuoteCartContext);
}
