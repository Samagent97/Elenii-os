"use client";

import { useEffect, useState } from "react";

export function useLocalData<T>(key: string, initialData: T) {
  const [data, setData] = useState<T>(initialData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(key);
    if (stored) {
      setData(JSON.parse(stored) as T);
    }
    setReady(true);
  }, [key]);

  useEffect(() => {
    if (ready) {
      window.localStorage.setItem(key, JSON.stringify(data));
    }
  }, [data, key, ready]);

  return [data, setData] as const;
}
