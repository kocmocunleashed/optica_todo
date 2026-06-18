import { useState } from 'react';
import styles from './Screen.module.css';
import { SketchButton } from '../components/sketch/SketchButton';

const presets = ['work', 'home', 'errands', 'health', 'study', 'shopping'];

export function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(['work']);
  return (
    <section className={styles.screen}>
      {step === 0 && (
        <div className={styles.stack}>
          <h1 className={styles.bigNumber}>inkwell</h1>
          <p className={styles.muted}>your tasks, written in light</p>
          <svg viewBox="0 0 260 80" className={styles.bars} aria-hidden="true">
            <path d="M22 48 C72 18 126 72 222 34" fill="transparent" stroke="var(--ink-gold-bright)" strokeDasharray="5 5" />
          </svg>
          <SketchButton onClick={() => setStep(1)}>open the book</SketchButton>
        </div>
      )}
      {step === 1 && (
        <div className={styles.stack}>
          <h1 className={styles.title}>what do you want to track?</h1>
          <div className={styles.grid7}>
            {presets.map((preset) => (
              <button
                key={preset}
                className={`${styles.day} ${selected.includes(preset) ? styles.selectedDay : ''}`}
                type="button"
                onClick={() => setSelected((items) => (items.includes(preset) ? items.filter((item) => item !== preset) : [...items, preset]))}
              >
                {preset}
              </button>
            ))}
          </div>
          <SketchButton disabled={selected.length === 0} onClick={() => setStep(2)}>
            keep writing
          </SketchButton>
        </div>
      )}
      {step === 2 && (
        <div className={styles.stack}>
          <h1 className={styles.title}>your first task</h1>
          <input className={styles.field} defaultValue={`plan ${selected[0]} tomorrow`} aria-label="first task" />
          <SketchButton onClick={() => (window.location.href = '/')}>done. let's go</SketchButton>
        </div>
      )}
    </section>
  );
}
