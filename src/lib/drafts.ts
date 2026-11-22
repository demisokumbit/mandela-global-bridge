import { useCallback, useEffect, useRef, useState } from "react";

const PREFIX = "mandela.draft.";

export interface DraftMeta {
  key: string;
  path: string;
  title: string;
  savedAt: string;
}

interface StoredDraft extends Omit<DraftMeta, "key"> {
  values: Record<string, string>;
}

/** Auto-saves form values locally as the user types; restores them on return. */
export function useFormDraft(
  key: string,
  initial: Record<string, string>,
  meta: { path: string; title: string },
) {
  const initialRef = useRef(initial);
  const metaRef = useRef(meta);
  metaRef.current = meta;
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [restored, setRestored] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      if (raw) {
        const d = JSON.parse(raw) as StoredDraft;
        setValues({ ...initialRef.current, ...d.values });
        setRestored(true);
      }
    } catch {
      /* ignore */
    }
    loaded.current = true;
  }, [key]);

  useEffect(() => {
    if (!loaded.current) return;
    const id = window.setTimeout(() => {
      const changed = Object.entries(values).some(
        ([k, v]) => v.trim() !== "" && v !== (initialRef.current[k] ?? ""),
      );
      if (changed) {
        const d: StoredDraft = { ...metaRef.current, values, savedAt: new Date().toISOString() };
        window.localStorage.setItem(PREFIX + key, JSON.stringify(d));
      } else {
        window.localStorage.removeItem(PREFIX + key);
      }
    }, 350);
    return () => window.clearTimeout(id);
  }, [key, values]);

  const set = useCallback((name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
  }, []);

  const clear = useCallback(() => {
    window.localStorage.removeItem(PREFIX + key);
    setValues(initialRef.current);
    setRestored(false);
  }, [key]);

  return { values, set, setValues, restored, clear };
}

export function listDrafts(): DraftMeta[] {
  const out: DraftMeta[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (!k?.startsWith(PREFIX)) continue;
    try {
      const d = JSON.parse(window.localStorage.getItem(k) ?? "") as StoredDraft;
      out.push({ key: k.slice(PREFIX.length), path: d.path, title: d.title, savedAt: d.savedAt });
    } catch {
      /* skip */
    }
  }
  return out.sort((a, b) => b.savedAt.localeCompare(a.savedAt));
}

export function discardDraft(key: string) {
  window.localStorage.removeItem(PREFIX + key);
}
