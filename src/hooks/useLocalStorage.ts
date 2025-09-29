import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  // State para armazenar o valor
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Pegar do localStorage
      const item = window.localStorage.getItem(key);
      // Parse JSON ou retorna initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // Se erro, retorna initialValue
      console.log(error);
      return initialValue;
    }
  });

  // Função para setar valor
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Permite value ser uma função para que possamos ter a mesma API que useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Salva no state
      setStoredValue(valueToStore);
      // Salva no localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      // Uma implementação mais robusta mostraria um erro
      console.log(error);
    }
  };

  return [storedValue, setValue] as const;
}