import { GripVertical } from 'lucide-react';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addDays, startOfDay } from 'date-fns';
import styles from './TaskRow.module.css';
import { DateChip } from '../sketch/DateChip';
import { InkSplash } from '../sketch/InkSplash';
import { PriorityStars } from '../sketch/PriorityStars';
import { SketchCheckbox } from '../sketch/SketchCheckbox';
import { StrikethroughText } from '../sketch/StrikethroughText';
import { TaskContextMenu } from './TaskContextMenu';
import { useHaptic } from '../../hooks/useHaptic';
import { useSwipeGesture } from '../../hooks/useSwipeGesture';
import { useTaskStore } from '../../store/taskStore';
import type { Task } from '../../types';
import { subtaskProgress } from '../../utils/taskHelpers';

export function TaskRow({ task, dragHandleProps }: { task: Task; dragHandleProps?: React.HTMLAttributes<HTMLSpanElement> }) {
  const navigate = useNavigate();
  const haptic = useHaptic();
  const completeTask = useTaskStore((state) => state.completeTask);
  const uncompleteTask = useTaskStore((state) => state.uncompleteTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const addTask = useTaskStore((state) => state.addTask);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [splash, setSplash] = useState(false);
  const longPress = useRef<number>();
  const swipe = useSwipeGesture(
    () => {
      setMenuOpen(true);
      setConfirmDelete(true);
    },
    () => updateTask(task.id, { dueDate: addDays(startOfDay(new Date()), 1) })
  );

  const toggleComplete = async (checked: boolean) => {
    haptic();
    setSplash(checked);
    window.setTimeout(() => setSplash(false), 550);
    if (checked) await completeTask(task.id);
    else await uncompleteTask(task.id);
  };

  return (
    <article className={styles.wrap}>
      <div
        className={`${styles.row} ${menuOpen ? styles.menuOpen : ''}`}
        {...swipe}
        onPointerDown={(event) => {
          swipe.onPointerDown(event);
          longPress.current = window.setTimeout(() => {
            haptic(18);
            setMenuOpen(true);
          }, 420);
        }}
        onPointerUp={(event) => {
          swipe.onPointerUp(event);
          window.clearTimeout(longPress.current);
        }}
        onPointerCancel={() => window.clearTimeout(longPress.current)}
      >
        <span>
          <SketchCheckbox checked={task.completed} priority={task.priority} onChange={toggleComplete} />
          <InkSplash active={splash} />
        </span>
        <div className={styles.main}>
          <button className={styles.textButton} type="button" onClick={() => navigate(`/task/${task.id}`)} aria-label={`open ${task.text}`}>
            <StrikethroughText complete={task.completed}>{task.text}</StrikethroughText>
          </button>
          <div className={styles.meta}>
            <DateChip date={task.dueDate} />
            {task.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                #{tag}
              </span>
            ))}
            {subtaskProgress(task) && <span className={styles.subtasks}>{subtaskProgress(task)}</span>}
          </div>
        </div>
        <div>
          <PriorityStars value={task.priority} onChange={(priority) => updateTask(task.id, { priority })} />
          {menuOpen && (
            <span className={styles.handle} {...dragHandleProps} aria-label="drag task">
              <GripVertical size={18} strokeWidth={1.5} />
            </span>
          )}
        </div>
      </div>
      {menuOpen && (
        <TaskContextMenu
          confirmDelete={confirmDelete}
          onDelete={() => deleteTask(task.id)}
          onPriority={() => updateTask(task.id, { priority: (((task.priority + 1) % 4) as 0 | 1 | 2 | 3) })}
          onDuplicate={() =>
            addTask({
              ...task,
              text: `${task.text} copy`,
              completed: false,
              completedAt: undefined,
              sortOrder: Date.now()
            })
          }
        />
      )}
    </article>
  );
}
