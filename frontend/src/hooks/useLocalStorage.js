import { useCallback, useState } from "react";

export function useLocalStorage(key, initial) {
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : initial;
    } catch {
      return initial;
    }
  });

  const setStored = useCallback(
    (v) => {
      setVal(v);
      try {
        localStorage.setItem(key, JSON.stringify(v));
      } catch {
        // ignore storage write failures (quota, privacy mode, etc.)
      }
    },
    [key]
  );

  return [val, setStored];
}

