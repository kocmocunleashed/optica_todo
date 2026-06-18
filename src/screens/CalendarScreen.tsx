import { addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameDay, isSameMonth, isToday, isTomorrow, startOfMonth, startOfWeek, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './CalendarScreen.module.css';
import { useTaskStore } from '../store/taskStore';

export function CalendarScreen() {
  const navigate = useNavigate();
  const tasks = useTaskStore((state) => state.tasks);
  const [month, setMonth] = useState(startOfMonth(new Date()));
  const days = useMemo(
    () =>
      eachDayOfInterval({
        start: startOfWeek(startOfMonth(month)),
        end: endOfWeek(endOfMonth(month))
      }),
    [month]
  );
  const weekdays = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

  return (
    <section className={styles.calendarScreen}>
      <div className={styles.top}>
        <button className={styles.iconButton} type="button" aria-label="previous month" onClick={() => setMonth(subMonths(month, 1))}>
          <ChevronLeft size={23} strokeWidth={1.5} />
        </button>
        <h1 className={styles.title}>{format(month, 'MMMM yyyy').toLowerCase()}</h1>
        <button className={styles.iconButton} type="button" aria-label="next month" onClick={() => setMonth(addMonths(month, 1))}>
          <ChevronRight size={23} strokeWidth={1.5} />
        </button>
      </div>
      <div className={styles.weekdayRow} aria-hidden="true">
        {weekdays.map((weekday) => (
          <span key={weekday} className={styles.weekday}>
            {weekday}
          </span>
        ))}
      </div>
      <div className={styles.monthGrid}>
        {days.map((day) => {
          const dayTasks = tasks.filter((task) => task.dueDate && isSameDay(task.dueDate, day)).sort((a, b) => Number(a.completed) - Number(b.completed));
          const shownTasks = dayTasks.slice(0, 4);
          const marker = isToday(day) ? 'today' : isTomorrow(day) ? 'tomorrow' : '';
          return (
            <article
              key={day.toISOString()}
              className={`${styles.day} ${!isSameMonth(day, month) ? styles.outside : ''} ${isToday(day) ? styles.today : ''} ${isTomorrow(day) ? styles.tomorrow : ''}`}
              aria-label={`${format(day, 'MMMM d')}${marker ? `, ${marker}` : ''}`}
            >
              <div className={styles.dayHead}>
                <span className={styles.dayNumber}>{format(day, 'd')}</span>
                {marker && <span className={styles.marker}>{marker}</span>}
              </div>
              <div className={styles.tasks}>
                {shownTasks.map((task) => (
                  <button key={task.id} className={`${styles.task} ${task.completed ? styles.done : ''}`} type="button" onClick={() => navigate(`/task/${task.id}`)} aria-label={`open ${task.text}`}>
                    {task.text}
                  </button>
                ))}
                {dayTasks.length > shownTasks.length && <span className={styles.more}>+{dayTasks.length - shownTasks.length} more</span>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
