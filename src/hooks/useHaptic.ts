import { useSettingsStore } from '../store/settingsStore';

export function useHaptic() {
  const enabled = useSettingsStore((state) => state.hapticFeedback);
  return (pattern: number | number[] = 12) => {
    if (enabled && 'vibrate' in navigator) navigator.vibrate(pattern);
  };
}
