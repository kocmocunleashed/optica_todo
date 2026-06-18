import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { useMemo, useState } from 'react';
import styles from './TaskListScreen.module.css';
import { AppHeader } from '../components/layout/AppHeader';
import { CategoryTabs } from '../components/layout/CategoryTabs';
import { SketchProgressRing } from '../components/sketch/SketchProgressRing';
import { TaskGroup } from '../components/task/TaskGroup';
import { TaskRow } from '../components/task/TaskRow';
import { useTaskGroups } from '../hooks/useTaskGroups';
import { useTaskStore } from '../store/taskStore';

export function TaskListScreen() {
  const tasks = useTaskStore((state) => state.tasks);
  const activeListId = useTaskStore((state) => state.activeListId);
  const reorderTasks = useTaskStore((state) => state.reorderTasks);
  const filtered = useMemo(() => tasks.filter((task) => activeListId === 'all' || task.listId === activeListId), [activeListId, tasks]);
  const groups = useTaskGroups(filtered);
  const [showCompleted, setShowCompleted] = useState(false);
  const done = filtered.filter((task) => task.completed).length;
  const total = filtered.length || 1;

  const onDragEnd = (event: DragEndEvent) => {
    if (event.over && event.active.id !== event.over.id) reorderTasks(String(event.active.id), String(event.over.id));
  };

  return (
    <>
      <AppHeader />
      <CategoryTabs />
      <div className={styles.progress}>
        <SketchProgressRing value={done / total} />
        <span>
          {done}/{filtered.length} done
        </span>
      </div>
      <DndContext onDragEnd={onDragEnd}>
        <TaskGroup title="overdue" tasks={groups.overdue} empty="all caught up." />
        <TaskGroup title="today" tasks={groups.today} empty="a quiet day. enjoy it." />
        <TaskGroup title="upcoming" tasks={groups.upcoming} />
        <TaskGroup title="someday" tasks={groups.someday} />
      </DndContext>
      {groups.completedToday.length > 0 && (
        <section className={styles.completed}>
          <button className={styles.completedButton} type="button" onClick={() => setShowCompleted((value) => !value)}>
            {groups.completedToday.length} completed today
          </button>
          {showCompleted && groups.completedToday.map((task) => <TaskRow key={task.id} task={task} />)}
        </section>
      )}
    </>
  );
}
