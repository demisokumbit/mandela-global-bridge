import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

import { DATA_STORAGE_KEY, makeDefaultData, mergeStoredData, type AppData } from "./mandela";

interface DataContextValue {
  data: AppData;
  update: (patch: Partial<AppData>) => void;
  reset: () => void;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => makeDefaultData());

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(DATA_STORAGE_KEY);
      if (stored) setData(mergeStoredData(JSON.parse(stored)));
    } catch {
      /* corrupted storage: keep defaults */
    }
  }, []);

  const update = useCallback((patch: Partial<AppData>) => {
    setData((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage full or blocked */
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    window.localStorage.removeItem(DATA_STORAGE_KEY);
    setData(makeDefaultData());
  }, []);

  return <DataContext.Provider value={{ data, update, reset }}>{children}</DataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useAppData must be used inside DataProvider");
  return ctx;
}
