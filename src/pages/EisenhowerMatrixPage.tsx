import { useState } from 'react';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../store/AppContext';
import type { Quadrant } from '../types';
import { QUADRANT_META, toFa } from '../utils/persian';

type StatusFilter = 'all' | 'pending' | 'completed';

const QUADRANT_STYLES: Record<
  Quadrant,
  {
    border: string;
    emptyIconWrap: string;
    countText: string;
  }
> = {
  q1: {
    border: 'border-light-error/35 dark:border-dark-error/35',
    emptyIconWrap:
      'bg-light-error-container/60 dark:bg-dark-error-container/40 text-light-error dark:text-dark-error',
    countText: 'text-light-error dark:text-dark-error',
  },
  q2: {
    border: 'border-light-purple/35 dark:border-dark-purple/35',
    emptyIconWrap:
      'bg-light-purple-container/60 dark:bg-dark-purple-container/40 text-light-purple dark:text-dark-purple',
    countText: 'text-light-purple dark:text-dark-purple',
  },
  q3: {
    border: 'border-light-warning/35 dark:border-dark-warning/35',
    emptyIconWrap:
      'bg-light-warning-container/60 dark:bg-dark-warning-container/40 text-light-warning dark:text-dark-warning',
    countText: 'text-light-warning dark:text-dark-warning',
  },
  q4: {
    border: 'border-light-turquoise/35 dark:border-dark-turquoise/35',
    emptyIconWrap:
      'bg-light-turquoise-container/60 dark:bg-dark-turquoise-container/40 text-light-turquoise dark:text-dark-turquoise',
    countText: 'text-light-turquoise dark:text-dark-turquoise',
  },
};

const QUADRANTS: Quadrant[] = ['q1', 'q2', 'q3', 'q4'];

const FILTERS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'همه' },
  { id: 'pending', label: 'در انتظار' },
  { id: 'completed', label: 'تکمیل‌شده' },
];

export function EisenhowerMatrixPage() {
  const { tasks, toggleTask, moveTaskQuadrant, deleteTask, openTaskModal } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [dragOverQuadrant, setDragOverQuadrant] = useState<Quadrant | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <>
      <Header
        title="ماتریس آیزنهاور"
        subtitle="اولویت‌بندی هوشمند کارها بر اساس اهمیت و فوریت"
        primaryAction={{
          label: 'افزودن کار جدید',
          icon: 'add_task',
          onClick: () => openTaskModal({ mode: 'create', quadrant: 'q1' }),
        }}
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Search & Filter Bar */}
        <section className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-gutter-md bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm p-gutter-md rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm">
          <div className="relative flex-1 max-w-md">
            <Icon
              name="search"
              className="text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در عنوان یا دسته‌بندی کارها..."
              className="w-full pr-10 pl-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 border border-light-outline-variant/60 dark:border-dark-outline-variant/60 font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus:border-light-primary dark:focus:border-dark-primary"
            />
          </div>

          <div
            role="tablist"
            aria-label="فیلتر وضعیت کارها"
            className="flex items-center gap-1 p-1 rounded-md bg-light-surface-container dark:bg-dark-surface-container w-fit"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-sm font-label text-label-md transition-all active:scale-[0.97] whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* 4-Quadrant Matrix */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
          {QUADRANTS.map((q) => {
            const meta = QUADRANT_META[q];
            const style = QUADRANT_STYLES[q];
            const filtered = tasks.filter((t) => {
              if (t.quadrant !== q) return false;
              if (filter === 'completed' && !t.completed) return false;
              if (filter === 'pending' && t.completed) return false;
              if (normalizedQuery) {
                const hay = `${t.title} ${t.category || ''} ${t.description || ''}`.toLowerCase();
                if (!hay.includes(normalizedQuery)) return false;
              }
              return true;
            });

            const isDropTarget = dragOverQuadrant === q;

            return (
              <div
                key={q}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverQuadrant(q);
                }}
                onDragLeave={() => setDragOverQuadrant((prev) => (prev === q ? null : prev))}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverQuadrant(null);
                  const id = e.dataTransfer.getData('text/plain');
                  if (id) moveTaskQuadrant(id, q);
                }}
                className={`p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border ${
                  style.border
                } ${
                  isDropTarget
                    ? 'ring-2 ring-light-primary/40 dark:ring-dark-primary/40'
                    : ''
                } shadow-sm flex flex-col gap-gutter-md min-h-[320px] transition-all`}
              >
                <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                  <div className="min-w-0">
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {meta.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {meta.subtitle}
                    </p>
                  </div>
                  <span
                    className={`font-label text-label-md tabular-nums shrink-0 ${style.countText}`}
                  >
                    {toFa(filtered.length)} مورد
                  </span>
                </header>

                <div className="flex-1 flex flex-col gap-gutter-sm">
                  {filtered.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 rounded-md border border-dashed border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container-low/40 dark:bg-dark-surface-container/30 gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl ${style.emptyIconWrap} flex items-center justify-center`}
                      >
                        <Icon name={meta.icon} className="text-[24px]" />
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {normalizedQuery || filter !== 'all'
                          ? 'نتیجه‌ای با این فیلتر یافت نشد.'
                          : meta.emptyText}
                      </p>
                      <button
                        type="button"
                        onClick={() => openTaskModal({ mode: 'create', quadrant: q })}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-light-primary dark:text-dark-primary font-label text-label-md shadow-sm hover:opacity-90 active:scale-[0.97] transition-all"
                      >
                        <Icon name="add" className="text-[18px]" />
                        <span>افزودن اولین کار</span>
                      </button>
                    </div>
                  ) : (
                    filtered.map((t) => (
                      <article
                        key={t.id}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', t.id);
                        }}
                        className={`task-enter p-gutter-md rounded-md bg-light-surface-container-low/90 dark:bg-dark-surface-container/90 backdrop-blur-sm border ${
                          t.completed
                            ? 'border-light-success/40 dark:border-dark-success/40 opacity-85'
                            : 'border-light-outline-variant/50 dark:border-dark-outline-variant/50'
                        } hover:shadow-md transition-all flex flex-col gap-2 cursor-grab active:cursor-grabbing`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <label className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
                            <input
                              type="checkbox"
                              checked={t.completed}
                              onChange={() => toggleTask(t.id)}
                              className="w-4 h-4 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-light-outline-variant dark:border-dark-outline-variant text-light-secondary dark:text-dark-secondary focus:ring-light-secondary transition-transform active:scale-90 shrink-0"
                            />
                            <span
                              className={`font-title text-title-md transition-all truncate ${
                                t.completed
                                  ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                                  : 'text-light-on-surface dark:text-dark-on-surface'
                              }`}
                            >
                              {t.title}
                            </span>
                          </label>
                          <span className="font-label text-label-sm text-light-on-navy-container dark:text-dark-on-navy-container shrink-0">
                            {t.priority || 'متوسط'}
                          </span>
                        </div>

                        {t.description && (
                          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2 pr-6">
                            {t.description}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          <div className="flex items-center gap-2 font-body text-body-sm">
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Icon name="schedule" className="text-[15px]" />
                              {t.deadline || 'امروز'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{t.category || 'کاری'}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <select
                              aria-label="انتقال به ربع دیگر"
                              value={t.quadrant}
                              onChange={(e) => moveTaskQuadrant(t.id, e.target.value as Quadrant)}
                              className="text-label-sm py-0.5 px-1.5 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                            >
                              <option value="q1">مهم و فوری</option>
                              <option value="q2">برنامه‌ریزی</option>
                              <option value="q3">واگذاری</option>
                              <option value="q4">حذف</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => openTaskModal({ mode: 'edit', task: t })}
                              aria-label="ویرایش"
                              className="p-1.5 rounded-sm hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors"
                            >
                              <Icon name="edit" className="text-[17px]" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteTask(t.id)}
                              aria-label="حذف"
                              className="p-1.5 rounded-sm text-light-error dark:text-dark-error hover:bg-light-error-container/40 dark:hover:bg-dark-error-container/30 transition-colors"
                            >
                              <Icon name="delete" className="text-[17px]" />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </main>
    </>
  );
}
