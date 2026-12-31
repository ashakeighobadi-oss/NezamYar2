import { useState, type FormEvent } from 'react';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../store/AppContext';
import { HABIT_DAY_LABELS, toFa } from '../utils/persian';

export function HabitsPage() {
  const { habits, addHabit, toggleHabitToday, toggleHabitDay, deleteHabit } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [habitTitle, setHabitTitle] = useState('');

  const total = habits.length;
  const doneCount = habits.filter((h) => h.doneToday).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!habitTitle.trim()) return;
    addHabit(habitTitle);
    setHabitTitle('');
    setModalOpen(false);
  };

  return (
    <>
      <Header
        title="عادت‌ها"
        subtitle="پیگیری روزانه، پیشرفت هفتگی و زنجیره تداوم عادت‌ها"
        primaryAction={{
          label: 'افزودن عادت',
          icon: 'add',
          onClick: () => setModalOpen(true),
        }}
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-6xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Weekly Habit Progress Summary */}
        <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              پیشرفت هفتگی عادت‌ها
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {total === 0
                ? 'هنوز عادتی ثبت نشده است. اولین عادت روزانه خود را بسازید.'
                : `تا امروز ${toFa(pct)}٪ از عادت‌های امروز (${toFa(doneCount)} از ${toFa(total)}) را ثبت کرده‌اید.`}
            </p>
          </div>
          <div className="flex items-center gap-gutter-md w-full sm:w-auto">
            <div className="flex-1 sm:w-48 h-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-light-turquoise dark:bg-dark-turquoise transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="font-headline text-title-lg text-light-turquoise dark:text-dark-turquoise tabular-nums shrink-0">
              {toFa(pct)}٪
            </span>
          </div>
        </section>

        {/* Daily Habits List */}
        {total === 0 ? (
          <section className="py-12 px-6 rounded-lg border border-dashed border-light-outline-variant/70 dark:border-dark-outline-variant/60 bg-light-surface-container-low/40 dark:bg-dark-surface-container/30 flex flex-col items-center text-center gap-3">
            <Icon
              name="self_improvement"
              className="text-[36px] text-light-turquoise dark:text-dark-turquoise"
            />
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              هنوز هیچ عادتی ثبت نکرده‌اید
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
              عادت‌های روزانه مثل مطالعه، ورزش یا مرور برنامه را اضافه کنید تا زنجیره تداوم شما ساخته شود.
            </p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-1 px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md shadow-sm active:scale-[0.98] transition-all"
            >
              افزودن اولین عادت
            </button>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {habits.map((h) => (
              <article
                key={h.id}
                className="task-enter p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div className="min-w-0">
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface truncate">
                      {h.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 mt-1 font-label text-label-md text-light-purple dark:text-dark-purple tabular-nums">
                      <Icon name="local_fire_department" className="text-[16px]" />
                      زنجیره {toFa(h.streak)} روزه
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleHabitToday(h.id)}
                      className={`px-3.5 py-2 rounded-md font-label text-label-md transition-all active:scale-[0.98] whitespace-nowrap ${
                        h.doneToday
                          ? 'bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container'
                          : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      }`}
                    >
                      {h.doneToday ? 'ثبت شد' : 'ثبت امروز'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteHabit(h.id)}
                      aria-label="حذف عادت"
                      className="w-9 h-9 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:bg-light-error-container/30 dark:hover:bg-dark-error-container/30 transition-colors"
                    >
                      <Icon name="delete" className="text-[18px]" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
                  {h.days.map((done, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleHabitDay(h.id, idx)}
                      aria-label={`${HABIT_DAY_LABELS[idx]}: ${done ? 'انجام شده' : 'انجام نشده'}`}
                      className="flex flex-col items-center gap-1 group"
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 ${
                          done
                            ? 'bg-light-turquoise dark:bg-dark-turquoise text-light-on-turquoise dark:text-dark-on-turquoise'
                            : 'bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        <Icon name={done ? 'check' : 'remove'} className="text-[16px]" />
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {HABIT_DAY_LABELS[idx]}
                      </span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {/* Add Habit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-scrim/50 dark:bg-dark-scrim/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="افزودن عادت جدید"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="modal-enter w-full max-w-md rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                افزودن عادت جدید
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="بستن"
                className="w-8 h-8 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                عنوان عادت
              </span>
              <input
                type="text"
                required
                autoFocus
                value={habitTitle}
                onChange={(e) => setHabitTitle(e.target.value)}
                placeholder="مثلاً مطالعه ۳۰ دقیقه کتاب"
                className="px-3 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high active:scale-[0.98] transition-all"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md shadow-sm active:scale-[0.98] transition-all"
              >
                ذخیره
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
