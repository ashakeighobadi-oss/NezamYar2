import { useMemo, useState } from 'react';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../store/AppContext';
import type { Quadrant, Task } from '../types';
import { TODAY_DAY, TODAY_SHORT_LABEL, toFa, WEEKDAY_FULL } from '../utils/persian';

const Q_CHIP_STYLES: Record<Quadrant, string> = {
  q1: 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container',
  q2: 'bg-light-purple-container dark:bg-dark-purple-container text-light-on-purple-container dark:text-dark-on-purple-container',
  q3: 'bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container',
  q4: 'bg-light-turquoise-container dark:bg-dark-turquoise-container text-light-on-turquoise-container dark:text-dark-on-turquoise-container',
};

const DAYS_IN_MONTH = Array.from({ length: 30 }, (_, i) => i + 1);
const WEEK_DAYS = [6, 7, 8, 9, 10, 11, 12];

export function CalendarPage() {
  const { tasks, openTaskModal } = useApp();
  const [view, setView] = useState<'month' | 'week'>('month');

  const tasksByDay = useMemo(() => {
    const map: Record<number, Task[]> = {};
    tasks.forEach((t) => {
      const d = Number(t.day) || TODAY_DAY;
      if (!map[d]) map[d] = [];
      map[d].push(t);
    });
    return map;
  }, [tasks]);

  const upcomingPending = useMemo(
    () => tasks.filter((t) => !t.completed).slice(0, 6),
    [tasks]
  );

  return (
    <>
      <Header
        title="تقویم شمسی"
        subtitle="دی ۱۴۰۵ · مشاهده کارها و مهلت‌ها روی تقویم"
        extraControls={
          <div className="flex rounded-md bg-light-surface-container dark:bg-dark-surface-container p-1 shrink-0">
            <button
              type="button"
              onClick={() => setView('month')}
              className={`px-3 py-1 rounded-sm font-label text-label-md transition-all whitespace-nowrap ${
                view === 'month'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              ماهانه
            </button>
            <button
              type="button"
              onClick={() => setView('week')}
              className={`px-3 py-1 rounded-sm font-label text-label-md transition-all whitespace-nowrap ${
                view === 'week'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              هفتگی
            </button>
          </div>
        }
        primaryAction={{
          label: 'افزودن کار',
          icon: 'add',
          onClick: () => openTaskModal({ mode: 'create', quadrant: 'q2', day: TODAY_DAY }),
        }}
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-7xl w-full mx-auto grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg">
        {/* Calendar Grid */}
        <section className="xl:col-span-8 p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              دی ماه ۱۴۰۵
            </h2>
            <span className="font-label text-label-sm text-light-turquoise dark:text-dark-turquoise">
              {TODAY_SHORT_LABEL}
            </span>
          </header>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-2 text-center font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant pb-2 border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            {WEEKDAY_FULL.map((w) => (
              <span key={w} className="truncate">
                {w}
              </span>
            ))}
          </div>

          {view === 'month' ? (
            <div className="grid grid-cols-7 gap-2">
              {DAYS_IN_MONTH.map((d) => {
                const isToday = d === TODAY_DAY;
                const dayTasks = tasksByDay[d] || [];
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => openTaskModal({ mode: 'create', quadrant: 'q2', day: d })}
                    className={`min-h-[82px] p-2 rounded-md border text-right flex flex-col justify-between transition-all active:scale-[0.98] ${
                      isToday
                        ? 'bg-light-navy-container/45 dark:bg-dark-navy-container/35 border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container-low/50 dark:bg-dark-surface-container/60 border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <span
                      className={`font-label text-label-md tabular-nums ${
                        isToday
                          ? 'text-light-primary dark:text-dark-primary font-bold'
                          : 'text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {toFa(d)}
                    </span>
                    <div className="flex sm:flex-col gap-1 w-full items-center sm:items-stretch overflow-hidden">
                      {dayTasks.slice(0, 3).map((x) => (
                        <span
                          key={x.id}
                          className={`hidden sm:block w-full truncate px-1.5 py-0.5 rounded-sm text-label-sm ${
                            Q_CHIP_STYLES[x.quadrant]
                          } ${x.completed ? 'line-through opacity-60' : ''}`}
                        >
                          {x.title}
                        </span>
                      ))}
                      {dayTasks.length > 0 && (
                        <span className="sm:hidden font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                          {toFa(dayTasks.length)}
                        </span>
                      )}
                      {dayTasks.length > 3 && (
                        <span className="hidden sm:block font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          +{toFa(dayTasks.length - 3)} مورد
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
              {WEEK_DAYS.map((d) => {
                const isToday = d === TODAY_DAY;
                const dayTasks = tasksByDay[d] || [];
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => openTaskModal({ mode: 'create', quadrant: 'q2', day: d })}
                    className={`p-3 rounded-md border min-h-[180px] text-right flex flex-col gap-2 transition-colors ${
                      isToday
                        ? 'border-light-primary dark:border-dark-primary bg-light-navy-container/30 dark:bg-dark-navy-container/25'
                        : 'border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container-low/50 dark:bg-dark-surface-container/60 hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {toFa(d)} دی
                    </span>
                    {dayTasks.length === 0 ? (
                      <span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        آزاد
                      </span>
                    ) : (
                      dayTasks.map((x) => (
                        <div
                          key={x.id}
                          className={`p-2 rounded-sm text-label-sm truncate ${Q_CHIP_STYLES[x.quadrant]} ${
                            x.completed ? 'line-through opacity-60' : ''
                          }`}
                        >
                          {x.title}
                        </div>
                      ))
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Upcoming Deadlines Sidebar */}
        <section className="xl:col-span-4 p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md h-fit">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              مهلت‌های پیش‌رو
            </h3>
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              دی ۱۴۰۵
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {upcomingPending.length === 0 ? (
              <div className="py-8 px-4 rounded-md border border-dashed border-light-outline-variant/70 dark:border-dark-outline-variant/60 bg-light-surface-container-low/40 dark:bg-dark-surface-container/30 flex flex-col items-center text-center gap-2.5">
                <Icon
                  name="event_available"
                  className="text-[28px] text-light-primary dark:text-dark-primary"
                />
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  هنوز مهلتی روی تقویم ثبت نشده است.
                </p>
                <button
                  type="button"
                  onClick={() => openTaskModal({ mode: 'create', quadrant: 'q2', day: TODAY_DAY })}
                  className="px-3.5 py-1.5 rounded-md bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary font-label text-label-md hover:opacity-85 active:scale-[0.98] transition-all"
                >
                  افزودن اولین کار
                </button>
              </div>
            ) : (
              upcomingPending.map((t) => {
                const isUrgent = t.quadrant === 'q1';
                return (
                  <div
                    key={t.id}
                    className={`p-3 rounded-md border flex flex-col gap-1 ${
                      isUrgent
                        ? 'bg-light-error-container/45 dark:bg-dark-error-container/30 border-light-error/30'
                        : 'bg-light-purple-container/40 dark:bg-dark-purple-container/25 border-light-purple/30'
                    }`}
                  >
                    <span
                      className={`font-label text-label-sm tabular-nums ${
                        isUrgent
                          ? 'text-light-error dark:text-dark-error'
                          : 'text-light-purple dark:text-dark-purple'
                      }`}
                    >
                      {t.deadline || `${toFa(t.day || TODAY_DAY)} دی`} · {toFa(t.time || '۱۰:۰۰')}
                    </span>
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {t.title}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </>
  );
}
