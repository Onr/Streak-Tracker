import { useState, useEffect, Dispatch, SetStateAction } from 'react';

const isTypeMatch = <T,>(value: unknown, reference: T): value is T => {
  if (Array.isArray(reference)) {
    return Array.isArray(value);
  }

  if (reference === null || reference === undefined) {
    return value === reference;
  }

  if (typeof reference === 'object') {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  return typeof value === typeof reference;
};

export function useLocalStorage<T,>(key: string, initialValue: T): [T, Dispatch<SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      if (!item) {
        return initialValue;
      }

      const parsed: unknown = JSON.parse(item);
      if (!isTypeMatch(parsed, initialValue)) {
        console.warn(`useLocalStorage: Discarding stored value for "${key}" because it does not match the expected shape.`);
        return initialValue;
      }

      return parsed;
    } catch (error) {
      console.warn(`useLocalStorage: Failed to read value for "${key}" from localStorage.`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      const valueToStore = typeof storedValue === 'function' 
          ? (storedValue as (val: T) => T)(storedValue) 
          : storedValue;
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`useLocalStorage: Failed to write value for "${key}" to localStorage.`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
