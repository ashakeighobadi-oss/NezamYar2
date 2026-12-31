import { useEffect, useState, type FormEvent } from 'react';
import { useApp } from '../store/AppContext';
import type { Quadrant, TimeBlock } from '../types';
import {
  getPriorityForQuadrant,
  getQuadrantFlags,
  getQuadrantFromFlags,
  JALALI_MONTHS,
  JALALI_YEARS,
  QUADRANT_META,
  TASK_CATEGORIES,
  TODAY_DAY,
  toEnDigits,
  toFa,
} from '../utils/persian';
import { Icon } from './Icon';

const DAY_OPTIONS = Array.from({ length: 30 }, (_, i) => i + 1);

const PREVIEW_STYLES: Record<Quadrant, string> = {
  q1: 'bg-light-error-container/60 dark:bg-dark-error-container/40 text-light-on-error-container dark:text-dark-on-error-container',
  q2: 'bg-light-purple-container/60 dark:bg-dark-purple-container/40 text-light-on-purple-container dark:text-dark-on-purple-container',
  q3: 'bg-light-warning-container/60 dark:bg-dark-warning-container/40 text-light-on-warning-container dark:text-dark-on-warning-container',
  q4: 'bg-light-turquoise-container/60 dark:bg-dark-turquoise-container/40 text-light-on-turquoise-container dark:text-dark-on-turquoise-container',
};

function toTimeInputValue(raw?: string): string {
  if (!raw) return '15:30';
  const en = toEnDigits(raw);
  const match = en.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return '15:30';
  return `${match[1].padStart(2, '0')}:${match[2]}`;
}

export function TaskModal() {
  const { taskModal, closeTaskModal, addTask, updateTask, setActivePage, showToast } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isImportant, setIsImportant] = useState(true);
  const [isUrgent, setIsUrgent] = useState(true);
  const [day, setDay] = useState<number>(TODAY_DAY);
  const [month, setMonth] = useState<string>('دی');
  const [year, setYear] = useState<string>('۱۴۰۵');
  const [time, setTime] = useState('15:30');
  const [timeBlock, setTimeBlock] = useState<TimeBlock>('afternoon');
  const [category, setCategory] = useState<string>('پروژه نظم‌یار');
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (!taskModal) return;
    setJustSaved(false);
    if (taskModal.mode === 'edit' && taskModal.task) {
      const t = taskModal.task;
      const flags = getQuadrantFlags(t.quadrant);
      setTitle(t.title);
      setDescription(t.description || '');
      setIsImportant(flags.isImportant);
      setIsUrgent(flags.isUrgent);
      setDay(t.day || TODAY_DAY);
      setMonth(t.month || 'دی');
      setYear(t.year || '۱۴۰۵');
      setTime(toTimeInputValue(t.time));
      setTimeBlock(t.timeBlock || 'afternoon');
      setCategory(t.category || 'کاری');
    } else {
      const q = taskModal.quadrant ?? 'q1';
      const flags = getQuadrantFlags(q);
      setTitle('');
      setDescription('');
      setIsImportant(flags.isImportant);
      setIsUrgent(flags.isUrgent);
      setDay(taskModal.day ?? TODAY_DAY);
      setMonth('دی');
      setYear('۱۴۰۵');
      setTime(toTimeInputValue(taskModal.time));
      setTimeBlock(taskModal.timeBlock ?? (flags.isUrgent ? 'morning' : 'afternoon'));
      setCategory('پروژه نظم‌یار');
    }
  }, [taskModal]);

  if (!taskModal) return null;

  const isEdit = taskModal.mode === 'edit' && Boolean(taskModal.task);
  const quadrant = getQuadrantFromFlags(isImportant, isUrgent);
  const previewMeta = QUADRANT_META[quadrant];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedTitle = title.trim();
    if (!cleanedTitle) return;

    const payload = {
      title: cleanedTitle,
      description: description.trim(),
      quadrant,
      priority: getPriorityForQuadrant(quadrant),
      deadline: `${toFa(day)} ${month} ${year}`,
      day,
      month,
      year,
      time: toFa(time || '15:30'),
      timeBlock,
      category,
    };

    if (isEdit && taskModal.task) {
      updateTask(taskModal.task.id, payload);
      showToast('تغییرات کار با موفقیت ذخیره شد.');
      closeTaskModal();
    } else {
      addTask(payload);
      setJustSaved(true);
      setTitle('');
      setDescription('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-scrim/50 dark:bg-dark-scrim/70 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-heading"
      onClick={closeTaskModal}
    >
      <section
        onClick={(e) => e.stopPropagation()}
        className="modal-enter w-full max-w-2xl my-auto rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-2xl overflow-hidden flex flex-col"
      >
        <header className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 bg-light-surface-container-low/50 dark:bg-dark-surface-container/40">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-10 h-10 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
              <Icon name={isEdit ? 'edit_note' : 'add_task'} className="text-[22px]" />
            </div>
            <div>
              <h2
                id="task-modal-heading"
                className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
              >
                {isEdit ? 'ویرایش کار' : 'ایجاد کار جدید'}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                اطلاعات کار را ثبت کنید تا در ماتریس آیزنهاور و تقویم قرار گیرد.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeTaskModal}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high shrink-0"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
          {/* Title */}
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              عنوان کار
            </span>
            <input
              type="text"
              required
              autoFocus
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (justSaved) setJustSaved(false);
              }}
              placeholder="مثلاً: تهیه گزارش هفتگی فروش"
              className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus:border-light-primary dark:focus:border-dark-primary"
            />
          </label>

          {/* Description */}
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              توضیحات
            </span>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="جزئیات، چک‌لیست یا لینک‌های مرتبط با این کار..."
              className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus:border-light-primary dark:focus:border-dark-primary"
            />
          </label>

          {/* Importance & Urgency Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                میزان اهمیت
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsImportant(true)}
                  className={`py-2.5 px-3 rounded-md font-label text-label-md transition-colors ${
                    isImportant
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  مهم
                </button>
                <button
                  type="button"
                  onClick={() => setIsImportant(false)}
                  className={`py-2.5 px-3 rounded-md font-label text-label-md transition-colors ${
                    !isImportant
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  غیرمهم
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                میزان فوریت
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsUrgent(true)}
                  className={`py-2.5 px-3 rounded-md font-label text-label-md transition-colors ${
                    isUrgent
                      ? 'bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  فوری
                </button>
                <button
                  type="button"
                  onClick={() => setIsUrgent(false)}
                  className={`py-2.5 px-3 rounded-md font-label text-label-md transition-colors ${
                    !isUrgent
                      ? 'bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error'
                      : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  غیرفوری
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Quadrant Preview */}
          <div
            className={`px-3.5 py-2.5 rounded-md flex items-center gap-2 font-label text-label-md ${PREVIEW_STYLES[quadrant]}`}
          >
            <Icon name={previewMeta.icon} className="text-[18px] shrink-0" />
            <span>{previewMeta.previewText}</span>
          </div>

          {/* Persian Date Picker & Time Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                انتخابگر تاریخ شمسی
              </span>
              <div className="grid grid-cols-3 gap-2">
                <select
                  aria-label="روز"
                  value={day}
                  onChange={(e) => setDay(Number(e.target.value))}
                  className="px-2 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md tabular-nums"
                >
                  {DAY_OPTIONS.map((d) => (
                    <option key={d} value={d}>
                      {toFa(d)}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="ماه"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="px-2 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md"
                >
                  {JALALI_MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="سال"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="px-2 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md tabular-nums"
                >
                  {JALALI_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  انتخاب ساعت
                </span>
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-2.5 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md tabular-nums"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  بازه روز
                </span>
                <select
                  value={timeBlock}
                  onChange={(e) => setTimeBlock(e.target.value as TimeBlock)}
                  className="w-full px-2 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md"
                >
                  <option value="morning">صبح</option>
                  <option value="afternoon">بعدازظهر</option>
                  <option value="evening">عصر و شب</option>
                </select>
              </label>
            </div>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              دسته‌بندی
            </span>
            <div className="flex flex-wrap gap-2">
              {TASK_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-md font-label text-label-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-light-turquoise dark:bg-dark-turquoise text-light-on-turquoise dark:text-dark-on-turquoise'
                        : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {justSaved && (
            <div className="p-3 rounded-md bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container font-label text-label-md flex items-center justify-between gap-2">
              <span>کار جدید با موفقیت ذخیره شد!</span>
              <button
                type="button"
                onClick={() => {
                  closeTaskModal();
                  setActivePage('matrix');
                }}
                className="underline whitespace-nowrap"
              >
                مشاهده در ماتریس
              </button>
            </div>
          )}

          <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <button
              type="button"
              onClick={closeTaskModal}
              className="px-gutter-lg py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high active:scale-[0.98] transition-all"
            >
              {justSaved ? 'بستن' : 'انصراف'}
            </button>
            <button
              type="submit"
              className="px-gutter-xl py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm hover:opacity-95 active:scale-[0.98] transition-all"
            >
              {isEdit ? 'ذخیره تغییرات' : 'ذخیره کار'}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
