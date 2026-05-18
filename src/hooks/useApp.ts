'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import type { TriageItemStatus } from '@/lib/types'; // Assuming TriageItemStatus is defined here

/**
 * Custom hook for managing state in localStorage, with SSR-safe initialization.
 * @param key The key to use for localStorage.
 * @param initialValue The initial value if not found in localStorage.
 * @returns A tuple containing the current value and a setter function.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const isMounted = useRef(false);

  // Read from localStorage only after component mounts (client-side)
  useEffect(() => {
    isMounted.current = true;
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
    }
    return () => {
      isMounted.current = false;
    };
  }, [key]);

  // Update localStorage when storedValue changes
  const setValue = useCallback((value: T) => {
    try {
      setStoredValue(value);
      if (isMounted.current) { // Only write if mounted (client-side)
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (error) {
      console.error(`Error writing localStorage key "${key}":`, error);
    }
  }, [key]);

  return [storedValue, setValue];
}

/**
 * Custom hook for filtering an array of items based on search string and status.
 * @param items The array of items to filter.
 * @param fields The keys of the item objects to search within.
 * @returns An object containing filtered items, search string, status string, and their setters.
 */
export function useFilter<T extends Record<string, unknown>>(
  items: T[],
  fields: (keyof T)[]
): {
  filtered: T[];
  search: string;
  setSearch: (s: string) => void;
  status: TriageItemStatus | '';
  setStatus: (s: TriageItemStatus | '') => void;
} {
  const [search, setSearch] = useState<string>('');
  const [status, setStatus] = useState<TriageItemStatus | ''>('');

  const filtered = useMemo(() => {
    let result = items;

    if (search) {
      const lowercasedSearch = search.toLowerCase();
      result = result.filter((item) =>
        fields.some((field) =>
          String(item[field] || '').toLowerCase().includes(lowercasedSearch)
        )
      );
    }

    if (status) {
      result = result.filter((item) => item.status === status);
    }

    return result;
  }, [items, search, status, fields]);

  return { filtered, search, setSearch, status, setStatus };
}

/**
 * Custom hook for managing modal state.
 * @returns An object containing modal open state, open/close functions, and the active item.
 */
export function useModal<T = unknown>(): {
  isOpen: boolean;
  open: (item?: T) => void;
  close: () => void;
  activeItem: T | null;
} {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<T | null>(null);

  const open = useCallback((item?: T) => {
    setIsOpen(true);
    if (item) {
      setActiveItem(item);
    }
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveItem(null);
  }, []);

  return { isOpen, open, close, activeItem };
}

/**
 * Custom hook for showing temporary toast notifications.
 * @returns An object containing toast message, type, visibility, and a show function.
 */
export function useDemoToast(): {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
  show: (msg: string, type?: 'success' | 'error' | 'info') => void;
} {
  const [message, setMessage] = useState<string>('');
  const [type, setType] = useState<'success' | 'error' | 'info'>('info');
  const [visible, setVisible] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const show = useCallback(
    (msg: string, toastType: 'success' | 'error' | 'info' = 'info') => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setMessage(msg);
      setType(toastType);
      setVisible(true);
      timerRef.current = setTimeout(() => {
        setVisible(false);
        setMessage('');
        setType('info');
      }, 2500); // Auto-hide after 2.5 seconds
    },
    []
  );

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { message, type, visible, show };
}