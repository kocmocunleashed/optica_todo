import { Calendar, Hash, Repeat, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { addDays, startOfDay } from 'date-fns';
import styles from './AddTaskSheet.module.css';
import { BottomSheet } from '../components/layout/BottomSheet';
import { PriorityStars } from '../components/sketch/PriorityStars';
import { SketchButton } from '../components/sketch/SketchButton';
import { cleanParsedDateText, parseNaturalDate } from '../hooks/useDateParser';
import { useHaptic } from '../hooks/useHaptic';
import { useSettingsStore } from '../store/settingsStore';
import { useTaskStore } from '../store/taskStore';
import type { RepeatConfig } from '../types';

export function AddTaskSheet({ onClose }: { onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const haptic = useHaptic();
  const defaultList = useSettingsStore((state) => state.defaultList);
  const activeListId = useTaskStore((state) => state.activeListId);
  const addTask = useTaskStore((state) => state.addTask);
  const [text, setText] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<0 | 1 | 2 | 3>(0);
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTagField, setShowTagField] = useState(false);
  const [tagDraft, setTagDraft] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [repeat, setRepeat] = useState<RepeatConfig | undefined>();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = async () => {
    const parsed = parseNaturalDate(text);
    const finalText = cleanParsedDateText(text);
    if (!finalText) return;
    const listId = activeListId === 'all' ? defaultList : activeListId;
    await addTask({
      text: finalText,
      notes,
      listId,
      priority,
      dueDate: dueDate ?? parsed,
      completed: false,
      subtasks: [],
      tags,
      repeat,
      sortOrder: Date.now()
    });
    haptic([12, 25, 12]);
    onClose();
  };

  return (
    <BottomSheet onClose={onClose}>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <input
          ref={inputRef}
          className={styles.input}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setDueDate(parseNaturalDate(event.target.value));
          }}
          placeholder="what needs doing?"
          aria-label="task text"
        />
        <textarea className={styles.notes} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="add a note..." aria-label="task notes" />
        <div className={styles.section}>
          <span className={styles.label}>quick options</span>
          <SketchButton aria-label="due today" onClick={() => setDueDate(startOfDay(new Date()))}>
            <Calendar size={16} strokeWidth={1.5} /> today
          </SketchButton>
          <SketchButton aria-label="due tomorrow" onClick={() => setDueDate(addDays(startOfDay(new Date()), 1))}>
            <Calendar size={16} strokeWidth={1.5} /> tomorrow
          </SketchButton>
          <SketchButton aria-label="pick date" aria-pressed={showDatePicker} onClick={() => setShowDatePicker((open) => !open)}>
            <Calendar size={16} strokeWidth={1.5} /> pick
          </SketchButton>
          <SketchButton
            aria-label="repeat task"
            aria-pressed={Boolean(repeat)}
            onClick={() => setRepeat((current) => (current ? undefined : { frequency: 'daily', interval: 1 }))}
          >
            <Repeat size={16} strokeWidth={1.5} /> repeat
          </SketchButton>
          <SketchButton aria-label="add tag" aria-pressed={showTagField} onClick={() => setShowTagField((open) => !open)}>
            <Hash size={16} strokeWidth={1.5} /> tag
          </SketchButton>
          <SketchButton aria-label="priority" aria-pressed={priority > 0} onClick={() => setPriority((((priority + 1) % 4) as 0 | 1 | 2 | 3))}>
            <Star size={16} strokeWidth={1.5} /> priority
          </SketchButton>
          <span className={styles.starsWrap}>
            <PriorityStars value={priority} onChange={setPriority} />
          </span>
          {showDatePicker && (
            <div className={styles.inlineField}>
              <input
                className={styles.dateField}
                type="date"
                aria-label="picked due date"
                value={dueDate ? dueDate.toISOString().slice(0, 10) : ''}
                onChange={(event) => setDueDate(event.target.value ? new Date(`${event.target.value}T00:00:00`) : undefined)}
              />
            </div>
          )}
          {showTagField && (
            <div className={styles.inlineField}>
              <input
                className={styles.tagField}
                value={tagDraft}
                onChange={(event) => setTagDraft(event.target.value.toLowerCase())}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter') return;
                  event.preventDefault();
                  const tag = tagDraft.trim().replace(/^#/, '');
                  if (tag && !tags.includes(tag)) setTags([...tags, tag]);
                  setTagDraft('');
                }}
                placeholder="tag name"
                aria-label="tag name"
              />
              <SketchButton
                aria-label="save tag"
                onClick={() => {
                  const tag = tagDraft.trim().replace(/^#/, '');
                  if (tag && !tags.includes(tag)) setTags([...tags, tag]);
                  setTagDraft('');
                }}
              >
                add
              </SketchButton>
            </div>
          )}
          {tags.length > 0 && (
            <div className={styles.chips}>
              {tags.map((tag) => (
                <span key={tag} className={styles.chip}>
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className={styles.footer}>
          <SketchButton onClick={onClose}>cancel</SketchButton>
          <SketchButton type="submit" disabled={!cleanParsedDateText(text)}>
            add task
          </SketchButton>
        </div>
      </form>
    </BottomSheet>
  );
}
