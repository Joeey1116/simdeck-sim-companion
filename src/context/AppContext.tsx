import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { getJSON, Keys, setJSON } from '../lib/storage';
import type { Briefing, Settings } from '../lib/types';
import { DEFAULT_SETTINGS } from '../lib/types';

interface AppContextValue {
  ready: boolean;
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  briefing: Briefing | null;
  setBriefing: (b: Briefing | null) => void;
}

const AppContext = createContext<AppContextValue>({
  ready: false,
  settings: DEFAULT_SETTINGS,
  updateSettings: () => {},
  briefing: null,
  setBriefing: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [briefing, setBriefingState] = useState<Briefing | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    (async () => {
      const [s, b] = await Promise.all([
        getJSON<Settings>(Keys.settings, DEFAULT_SETTINGS),
        getJSON<Briefing | null>(Keys.briefing, null),
      ]);
      const merged = { ...DEFAULT_SETTINGS, ...s };
      // Migrate legacy default-aircraft ids to ICAO codes (full picker).
      const legacy: Record<string, string> = { b738: 'B738', a320neo: 'A20N', c172: 'C172' };
      if (legacy[merged.defaultAircraftId]) merged.defaultAircraftId = legacy[merged.defaultAircraftId];
      setSettings(merged);
      setBriefingState(b);
      loaded.current = true;
      setReady(true);
    })();
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      void setJSON(Keys.settings, next);
      return next;
    });
  }, []);

  const setBriefing = useCallback((b: Briefing | null) => {
    setBriefingState(b);
    void setJSON(Keys.briefing, b);
  }, []);

  const value = useMemo(
    () => ({ ready, settings, updateSettings, briefing, setBriefing }),
    [ready, settings, updateSettings, briefing, setBriefing],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  return useContext(AppContext);
}
