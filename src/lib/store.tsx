import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { DATA_STORAGE_KEY, makeDefaultData, mergeStoredData, type AppData } from "./mandela";

/**
 * Local-first data repository. Every read/write goes through this provider so the storage
 * backend (localStorage today) can be swapped for a cloud database in one place.
 */
type Patch = Partial<AppData> | ((prev: AppData) => Partial<AppData>);

interface DataContextValue {
  data: AppData;
  hydrated: boolean;
  update: (patch: Patch) => void;
  reset: () => void;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => makeDefaultData());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(DATA_STORAGE_KEY);
      if (stored) setData(mergeStoredData(JSON.parse(stored)));
    } catch {
      /* corrupted storage: keep defaults */
    }
    setHydrated(true);
  }, []);

  const update = useCallback((patch: Patch) => {
    setData((prev) => {
      const next = { ...prev, ...(typeof patch === "function" ? patch(prev) : patch) };
      try {
        window.localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(next));
      } catch {
        toast.error("Storage is full on this device. Try a smaller photo.");
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    window.localStorage.removeItem(DATA_STORAGE_KEY);
    setData(makeDefaultData());
  }, []);

  return (
    <DataContext.Provider value={{ data, hydrated, update, reset }}>{children}</DataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useAppData must be used inside DataProvider");
  return ctx;
}
