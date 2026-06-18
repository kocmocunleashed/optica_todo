import styles from './Screen.module.css';
import { SketchCheckbox } from '../components/sketch/SketchCheckbox';
import { useSettingsStore } from '../store/settingsStore';

export function SettingsScreen() {
  const settings = useSettingsStore();
  return (
    <section className={styles.screen}>
      <h1 className={styles.title}>settings</h1>
      <div className={styles.panel}>
        <label className={styles.row}>
          <span>default due time</span>
          <input className={styles.field} type="time" value={settings.defaultDueTime} onChange={(event) => settings.updateSettings({ defaultDueTime: event.target.value })} />
        </label>
        <label className={styles.row}>
          <span>completed tasks</span>
          <select className={styles.select} value={settings.completedBehavior} onChange={(event) => settings.updateSettings({ completedBehavior: event.target.value as 'hide' | 'collapse' | 'show' })}>
            <option value="collapse">collapse</option>
            <option value="hide">hide</option>
            <option value="show">show</option>
          </select>
        </label>
        <label className={styles.row}>
          <span>haptics</span>
          <SketchCheckbox checked={settings.hapticFeedback} onChange={(checked) => settings.updateSettings({ hapticFeedback: checked })} label="toggle haptics" />
        </label>
      </div>
    </section>
  );
}
