import { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../store/AppContext';
import { TODAY_FULL_LABEL, toFa } from '../utils/persian';

const CHART_DAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'امروز', 'جمعه'];

function getFormattedClock(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return toFa(`${hh}:${mm}`);
}

export function DashboardPage() {
  const { tasks, openTaskModal, setActivePage, toggleTask } = useApp();
  const [clock, setClock] = useState(getFormattedClock);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(getFormattedClock()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const q1Pending = tasks.filter((t) => t.quadrant === 'q1' && !t.completed).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;
  const maxChartVal = Math.max(completed, 1);

  const importantPending = tasks
    .filter((t) => !t.completed && (t.quadrant === 'q1' || t.quadrant === 'q2'))
    .slice(0, 3);

  return (
    <>
      <Header
        title="داشبورد"
        subtitle="نمای کلی بهره‌وری و برنامه‌های امروز"
        extraControls={
          <div className="hidden md:flex items-center gap-gutter-sm px-3 py-1.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 whitespace-nowrap shrink-0">
            <Icon name="schedule" className="text-[18px] text-light-turquoise dark:text-dark-turquoise" />
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              {TODAY_FULL_LABEL}
            </span>
            <span className="text-light-outline-variant dark:text-dark-outline-variant">|</span>
            <span className="font-label text-label-md text-light-primary dark:text-dark-primary tabular-nums">
              {clock}
            </span>
          </div>
        }
        primaryAction={{
          label: 'افزودن کار جدید',
          icon: 'add_task',
          onClick: () => openTaskModal({ mode: 'create', quadrant: 'q1' }),
        }}
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Welcome Banner */}
        <section className="rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 p-gutter-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-gutter-sm text-label-sm">
              <span className="font-label text-light-turquoise dark:text-dark-turquoise">
                آماده شروع
              </span>
              <span className="md:hidden text-light-outline-variant dark:text-dark-outline-variant">·</span>
              <span className="md:hidden font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {TODAY_FULL_LABEL}
              </span>
            </div>
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              سلام، خوش آمدی!
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {total === 0
                ? 'هنوز کاری ثبت نشده است. اولین کار امروزت را اضافه کن تا برنامه‌ریزی شروع شود.'
                : `امروز ${toFa(pending)} کار در انتظار داری که ${toFa(q1Pending)} مورد آن در بخش مهم و فوری است.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => setActivePage('assistant')}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-purple-container dark:bg-dark-purple-container text-light-on-purple-container dark:text-dark-on-purple-container font-label text-label-lg hover:opacity-90 transition-opacity active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Icon name="auto_awesome" className="text-[20px]" />
              <span>مشورت با آریا</span>
            </button>
            <button
              type="button"
              onClick={() => setActivePage('matrix')}
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <Icon name="grid_view" className="text-[20px]" />
              <span>مشاهده ماتریس</span>
            </button>
          </div>
        </section>

        {/* KPI Metrics Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                پیشرفت کارهای امروز
              </span>
              <span className="w-9 h-9 rounded-md bg-light-turquoise-container dark:bg-dark-turquoise-container text-light-on-turquoise-container dark:text-dark-on-turquoise-container flex items-center justify-center shrink-0">
                <Icon name="speed" className="text-[20px]" />
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {toFa(pct)}٪
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {total ? `${toFa(completed)} از ${toFa(total)} تکمیل شده` : 'بدون کار ثبت‌شده'}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-turquoise dark:bg-dark-turquoise transition-all duration-500 ease-out"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </article>

          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                کارهای تکمیل‌شده
              </span>
              <span className="w-9 h-9 rounded-md bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container flex items-center justify-center shrink-0">
                <Icon name="task_alt" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {toFa(completed)}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                از {toFa(total)} کار
              </span>
            </div>
          </article>

          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                کارهای در انتظار
              </span>
              <span className="w-9 h-9 rounded-md bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container flex items-center justify-center shrink-0">
                <Icon name="pending_actions" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {toFa(pending)}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {toFa(q1Pending)} مورد فوری
              </span>
            </div>
          </article>

          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                زنجیره تمرکز هفتگی
              </span>
              <span className="w-9 h-9 rounded-md bg-light-purple-container dark:bg-dark-purple-container text-light-on-purple-container dark:text-dark-on-purple-container flex items-center justify-center shrink-0">
                <Icon name="local_fire_department" className="text-[20px]" />
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {completed > 0 ? '۱ روز' : '۰ روز'}
              </span>
              <span className="font-body text-body-sm text-light-purple dark:text-dark-purple">
                {completed > 0 ? 'تداوم عالی امروز' : 'شروع مسیر تمرکز'}
              </span>
            </div>
          </article>
        </section>

        {/* Main Grid: Weekly Chart + Deadlines */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <section className="lg:col-span-7 p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col justify-between gap-gutter-lg">
            <header className="flex items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  نمودار بهره‌وری هفتگی
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  تعداد کارهای تکمیل‌شده در هفته جاری (شنبه تا جمعه)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePage('reports')}
                className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
              >
                گزارش کامل
              </button>
            </header>

            <div className="grid grid-cols-7 gap-gutter-sm items-end h-52 pt-4">
              {CHART_DAYS.map((day, i) => {
                const isToday = i === 5;
                const val = isToday ? completed : 0;
                const h = val ? Math.max(16, Math.round((val / maxChartVal) * 90)) : 6;
                return (
                  <div key={day} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span
                      className={`font-label text-label-sm tabular-nums ${
                        isToday
                          ? 'text-light-turquoise dark:text-dark-turquoise'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {toFa(val)}
                    </span>
                    <div
                      className={`w-full max-w-[36px] rounded-t-md transition-all duration-500 ${
                        isToday
                          ? 'bg-light-turquoise dark:bg-dark-turquoise shadow-sm'
                          : 'bg-light-surface-container-high dark:bg-dark-surface-container-high'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                    <span
                      className={`font-label text-label-sm whitespace-nowrap ${
                        isToday
                          ? 'text-light-turquoise dark:text-dark-turquoise'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-5 p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between">
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                مهلت‌های مهم پیش‌رو
              </h3>
              <button
                type="button"
                onClick={() => setActivePage('matrix')}
                className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
              >
                ماتریس
              </button>
            </header>

            <div className="flex-1 flex flex-col gap-gutter-sm">
              {importantPending.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-6 px-4 rounded-md border border-dashed border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container-low/40 dark:bg-dark-surface-container/30 gap-2">
                  <Icon
                    name="event_available"
                    className="text-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  />
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    هنوز مهلت مهمی ثبت نشده است.
                  </p>
                </div>
              ) : (
                importantPending.map((t) => (
                  <div
                    key={t.id}
                    className="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
                        {t.title}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        <span
                          className={
                            t.quadrant === 'q1'
                              ? 'text-light-error dark:text-dark-error font-medium'
                              : 'text-light-purple dark:text-dark-purple font-medium'
                          }
                        >
                          {t.quadrant === 'q1' ? 'مهم و فوری' : 'مهم و غیرفوری'}
                        </span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{t.category || 'کاری'}</span>
                      </p>
                    </div>
                    <span className="font-label text-label-sm text-light-on-navy-container dark:text-dark-on-navy-container shrink-0 tabular-nums whitespace-nowrap">
                      {t.deadline || 'امروز'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Today's Schedule */}
        <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest/90 dark:bg-dark-surface-container-low/90 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <div>
              <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                برنامه زمان‌بندی امروز
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                کارهای زمان‌بندی‌شده برای پنج‌شنبه ۱۱ دی
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePage('planner')}
              className="inline-flex items-center gap-1 font-label text-label-md text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
            >
              <span>مدیریت برنامه روزانه</span>
              <Icon name="chevron_left" className="text-[18px]" />
            </button>
          </header>

          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-8 px-4 rounded-md border border-dashed border-light-outline-variant/60 dark:border-dark-outline-variant/50 bg-light-surface-container-low/40 dark:bg-dark-surface-container/30 gap-3">
              <Icon
                name="calendar_add_on"
                className="text-[30px] text-light-turquoise dark:text-dark-turquoise"
              />
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                برنامه امروز خالی است. اولین کار را اضافه کنید.
              </p>
              <button
                type="button"
                onClick={() => openTaskModal({ mode: 'create', quadrant: 'q1' })}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:opacity-90 active:scale-[0.98] transition-all"
              >
                افزودن اولین کار
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              {tasks.slice(0, 6).map((t) => (
                <article
                  key={t.id}
                  className="p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-md text-light-primary dark:text-dark-primary tabular-nums">
                      {toFa(t.time || '۱۴:۰۰')}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleTask(t.id)}
                      className={`font-label text-label-sm transition-opacity hover:opacity-80 ${
                        t.completed
                          ? 'text-light-success dark:text-dark-success'
                          : 'text-light-turquoise dark:text-dark-turquoise'
                      }`}
                    >
                      {t.completed ? 'انجام شد' : 'در انتظار'}
                    </button>
                  </div>
                  <p
                    className={`font-title text-title-md ${
                      t.completed
                        ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        : 'text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {t.title}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.category || 'کاری'}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
