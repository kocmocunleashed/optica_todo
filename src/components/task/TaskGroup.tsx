import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import styles from './TaskGroup.module.css';
import { TaskRow } from './TaskRow';
import type { Task } from '../../types';

function SortableTask({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }}>
      <TaskRow task={task} dragHandleProps={{ ...attributes, ...listeners }} />
    </div>
  );
}

export function TaskGroup({ title, tasks, empty }: { title: string; tasks: Task[]; empty?: string }) {
  return (
    <section className={styles.group}>
      <h2 className={styles.title}>{title}</h2>
      {tasks.length === 0 ? (
        <p className={styles.empty}>{empty ?? 'blank page. your move.'}</p>
      ) : (
        <SortableContext items={tasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <SortableTask key={task.id} task={task} />
          ))}
        </SortableContext>
      )}
    </section>
  );
}
