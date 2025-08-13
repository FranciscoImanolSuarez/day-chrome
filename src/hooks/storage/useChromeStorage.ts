import { useState, useEffect } from 'react';
import { ChromeStorageService } from '@/services/storage/chromeStorage';

export function useChromeStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const storage = new ChromeStorageService();

  useEffect(() => {
    const loadValue = async () => {
      const storedValue = await storage.get<T>(key);
      if (storedValue !== null) {
        setValue(storedValue);
      }
    };
    loadValue();
  }, [key]);

  const updateValue = async (newValue: T) => {
    setValue(newValue);
    await storage.set(key, newValue);
  };

  return [value, updateValue] as const;
}
