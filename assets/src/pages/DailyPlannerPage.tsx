import { useState } from 'react';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../store/AppContext';
import type { TimeBlock } from '../types';
import { TIME_BLOCK_META, TODAY_FULL_LABEL, toFa } from '../utils/persian';

const BLOCKS: TimeBlock[] = ['morning', 'afternoon', 'evening'];

const BLOCK_STYLES: Record<
  TimeBlock,
  {
    border: string;
    accent: string;
    badgeText: string;
  }
> = {
  morning: {
    border: 'border-light-turquoise/35 dark:border-dark-turquoise/35',
    accent: 'text-light-turquoise dark:text-dark-turquoise',
    badgeText: 'text-light-on-turquoise-container dark:text-dark-turquoise',
  },
  afternoon: {
    border: 'border-light-primary/35 dark:border-dark-primary/35',
    accent: 'text-light-primary dark:text-dark-primary',
    badgeText: 'text-light-on-navy-container dark:text-dark-navy',
  },
  evening: {
    border: 'border-light-purple/35 dark:border-dark-purple/35',
    accent: 'text-light-purple dark:text-dark-purple',
    badgeText: 'text-light-on-purple-container dark:text-dark-purple',
  },
};

export function DailyPlannerPage() {
  const { tasks, moveTaskTimeBlock, toggleTask, openTaskModal } = useApp();
  const [dragOverBlock, setDragOverBlock] = useState<TimeBlock | null>(null);

  return (
    <>
      <Header
        title="برنامه روزانه"
        subtitle={`${TODAY_FULL_LABEL} · تایم‌لاین و زمان‌بندی بلوکی (کشیدن و رها کردن)`}
        primaryAction={{
          label: 'افزودن به برنامه',
          icon: 'add',
          onClick: () =>
            openTaskModal({
              mode: 'create',
              quadrant: 'q2',
              timeBlock: 'morning',
              time: '09:00',
            }),
        }}
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
        {BLOCKS.map((block) => {
          const meta = TIME_BLOCK_META[block];
          const style = BLOCK_STYLES[block];
          const list = tasks.filter((t) => (t.timeBlock || 'morning') === block);
          const isDropTarget = dragOverBlock === block;

          return (
            <section
              key={block}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverBlock(block);
              }}
              onDragLeave={() => setDragOverBlock((prev) => (prev === block ? null : prev))}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverBlock(null);
                const id = e.dataTransfer.getData('text/plain');
                if (id) moveTaskTimeBlock(id, block);
              }}
              className={`p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border ${
                style.border
              } ${
                isDropTarget
                  ? 'ring-2 ring-light-primary/40 dark:ring-dark-primary/40'
                  : ''
              } shadow-sm flex flex-col gap-gutter-md min-h-[420px] transition-all`}
            >
              <header className="flex items-center justify-between gap-2 pb-gutter-sm border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                <div className="flex items-center gap-2">
                  <Icon name={meta.icon} className={`text-[22px] ${style.accent}`} />
                  <div>
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {meta.title}
                    </h2>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {meta.range}
                    </span>
                  </div>
                </div>
                <span className={`font-label text-label-sm whitespace-nowrap ${style.badgeText}`}>
                  {meta.badge}
                </span>
              </header>

              <div className="flex-1 flex flex-col gap-gutter-sm">
                {list.length === 0 ? (
                  <div className="flex-1 py-10 px-4 rounded-md border border-dashed border-light-outline-variant/70 dark:border-dark-outline-variant/60 bg-light-surface-container-low/40 dark:bg-dark-surface-container/30 flex flex-col items-center justify-center text-center gap-2.5">
                    <Icon name={meta.icon} className={`text-[28px] ${style.accent}`} />
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {meta.emptyText}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        openTaskModal({
                          mode: 'create',
                          quadrant: 'q2',
                          timeBlock: block,
                          time: block === 'morning' ? '09:00' : block === 'afternoon' ? '14:00' : '18:30',
                        })
                      }
                      className="px-3 py-1.5 rounded-md bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary font-label text-label-sm hover:opacity-85 active:scale-[0.98] transition-all"
                    >
                      افزودن کار
                    </button>
                  </div>
                ) : (
                  list.map((t) => (
                    <article
                      key={t.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', t.id);
                      }}
                      className="task-enter p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 cursor-grab active:cursor-grabbing flex flex-col gap-1.5 shadow-sm hover:border-light-primary/50 dark:hover:border-dark-primary/50 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-label text-label-sm tabular-nums ${style.accent}`}>
                          {toFa(t.time || '۰۹:۰۰')}
                        </span>
                        <Icon
                          name="drag_indicator"
                          className="text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        />
                      </div>

                      <div className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          checked={t.completed}
                          onChange={() => toggleTask(t.id)}
                          aria-label={`تکمیل ${t.title}`}
                          className="mt-1 w-4 h-4 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high border-light-outline-variant dark:border-dark-outline-variant text-light-secondary dark:text-dark-secondary focus:ring-light-secondary shrink-0"
                        />
                        <h3
                          className={`font-title text-title-md text-light-on-surface dark:text-dark-on-surface ${
                            t.completed ? 'line-through opacity-60' : ''
                          }`}
                        >
                          {t.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        <span className="font-body text-body-sm">{t.category || 'عمومی'}</span>
                        <select
                          aria-label="تغییر بازه زمانی"
                          value={t.timeBlock}
                          onChange={(e) =>
                            moveTaskTimeBlock(t.id, e.target.value as TimeBlock)
                          }
                          className="text-label-sm py-0.5 px-1.5 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                        >
                          <option value="morning">صبح</option>
                          <option value="afternoon">بعدازظهر</option>
                          <option value="evening">عصر و شب</option>
                        </select>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </main>
    </>
  );
}
