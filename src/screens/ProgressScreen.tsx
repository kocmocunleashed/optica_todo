import { format, isSameDay, subDays } from 'date-fns';
import styles from './Screen.module.css';
import { SketchProgressRing } from '../components/sketch/SketchProgressRing';
import { useTaskStore } from '../store/taskStore';

export function ProgressScreen() {
  const tasks = useTaskStore((state) => state.tasks);
  const lists = useTaskStore((state) => state.lists);
  const todayDone = tasks.filter((task) => task.completedAt && isSameDay(task.completedAt, new Date()));
  const week = Array.from({ length: 7 }, (_, index) => subDays(new Date(), 6 - index));
  const recent = tasks.filter((task) => task.completedAt).sort((a, b) => Number(b.completedAt) - Number(a.completedAt)).slice(0, 10);

  return (
    <section className={styles.screen}>
      <h1 className={styles.title}>today's score</h1>
      <div className={styles.bigNumber}>{todayDone.length}</div>
      <p className={styles.muted}>tasks completed</p>
      <div className={styles.panel}>
        <h2 className={styles.title}>streak</h2>
        <div className={styles.dots}>
          {week.map((day) => (
            <span key={day.toISOString()} className={`${styles.dot} ${tasks.some((task) => task.completedAt && isSameDay(task.completedAt, day)) ? '' : styles.doneDot}`} />
          ))}
        </div>
      </div>
      <svg className={styles.bars} viewBox="0 0 280 120" aria-label="this week">
        {week.map((day, index) => {
          const count = tasks.filter((task) => task.completedAt && isSameDay(task.completedAt, day)).length;
          const height = Math.min(94, 12 + count * 18);
          return <path key={day.toISOString()} d={`M${18 + index * 38} 110 C${18 + index * 38} ${110 - height} ${38 + index * 38} ${110 - height + 4} ${38 + index * 38} 110 Z`} fill="transparent" stroke="var(--ink-gold-bright)" strokeDasharray="4 3" />;
        })}
      </svg>
      <div className={styles.panel}>
        <h2 className={styles.title}>lists breakdown</h2>
        {lists.map((list) => {
          const listTasks = tasks.filter((task) => task.listId === list.id);
          const done = listTasks.filter((task) => task.completed).length;
          return (
            <div className={styles.row} key={list.id}>
              <span>{list.name}</span>
              <SketchProgressRing value={listTasks.length ? done / listTasks.length : 0} size={36} />
            </div>
          );
        })}
      </div>
      <div className={styles.panel}>
        <h2 className={styles.title}>recent completions</h2>
        {recent.map((task) => (
          <div className={styles.row} key={task.id}>
            <span>{task.text}</span>
            <span className={styles.muted}>{task.completedAt && format(task.completedAt, 'h:mm a').toLowerCase()}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
