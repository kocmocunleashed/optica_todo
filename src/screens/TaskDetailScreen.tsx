import { ArrowLeft, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { format } from 'date-fns';
import styles from './Screen.module.css';
import { PriorityStars } from '../components/sketch/PriorityStars';
import { SketchButton } from '../components/sketch/SketchButton';
import { SketchCheckbox } from '../components/sketch/SketchCheckbox';
import { SubtaskRow } from '../components/task/SubtaskRow';
import { useTaskStore } from '../store/taskStore';
import type { Subtask } from '../types';

export function TaskDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tasks = useTaskStore((state) => state.tasks);
  const lists = useTaskStore((state) => state.lists);
  const updateTask = useTaskStore((state) => state.updateTask);
  const completeTask = useTaskStore((state) => state.completeTask);
  const uncompleteTask = useTaskStore((state) => state.uncompleteTask);
  const task = useMemo(() => tasks.find((item) => item.id === id), [id, tasks]);
  const [subtaskText, setSubtaskText] = useState('');

  if (!task) return <section className={styles.screen}>nothing found in the ink.</section>;

  const setSubtasks = (subtasks: Subtask[]) => updateTask(task.id, { subtasks });

  return (
    <section className={styles.screen}>
      <div className={styles.top}>
        <button className={styles.iconButton} type="button" aria-label="go back" onClick={() => navigate(-1)}>
          <ArrowLeft size={23} strokeWidth={1.5} />
        </button>
        <SketchCheckbox checked={task.completed} onChange={(checked) => (checked ? completeTask(task.id) : uncompleteTask(task.id))} size={30} />
      </div>
      <div className={styles.stack}>
        <textarea className={styles.area} value={task.text} aria-label="task text" onChange={(event) => updateTask(task.id, { text: event.target.value })} />
        <textarea className={styles.area} value={task.notes ?? ''} aria-label="notes" placeholder="notes" onChange={(event) => updateTask(task.id, { notes: event.target.value })} />
        <input
          className={styles.field}
          type="date"
          aria-label="due date"
          value={task.dueDate ? format(task.dueDate, 'yyyy-MM-dd') : ''}
          onChange={(event) => updateTask(task.id, { dueDate: event.target.value ? new Date(`${event.target.value}T00:00:00`) : undefined })}
        />
        <PriorityStars value={task.priority} onChange={(priority) => updateTask(task.id, { priority })} />
        <select className={styles.select} aria-label="list" value={task.listId} onChange={(event) => updateTask(task.id, { listId: event.target.value })}>
          {lists.map((list) => (
            <option key={list.id} value={list.id}>
              {list.name}
            </option>
          ))}
        </select>
        <div className={styles.panel}>
          <h2 className={styles.title}>subtasks</h2>
          {task.subtasks.map((subtask) => (
            <SubtaskRow
              key={subtask.id}
              subtask={subtask}
              onToggle={() => setSubtasks(task.subtasks.map((item) => (item.id === subtask.id ? { ...item, completed: !item.completed } : item)))}
            />
          ))}
          <div className={styles.row}>
            <input className={styles.field} value={subtaskText} onChange={(event) => setSubtaskText(event.target.value)} placeholder="add subtask" aria-label="add subtask" />
            <SketchButton
              aria-label="add subtask"
              onClick={() => {
                if (!subtaskText.trim()) return;
                setSubtasks([...task.subtasks, { id: crypto.randomUUID(), text: subtaskText.trim(), completed: false }]);
                setSubtaskText('');
              }}
            >
              <Plus size={16} strokeWidth={1.5} />
            </SketchButton>
          </div>
        </div>
        <p className={styles.muted}>
          created {format(task.createdAt, 'MMM d, yyyy h:mm a').toLowerCase()} · updated {format(task.updatedAt, 'MMM d, yyyy h:mm a').toLowerCase()}
        </p>
      </div>
    </section>
  );
}
