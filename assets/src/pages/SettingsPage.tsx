import { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp, type ClearScope } from '../store/AppContext';
import { toFa } from '../utils/persian';

const CLEAR_MESSAGES: Record<ClearScope, { title: string; desc: string }> = {
  completed: {
    title: 'پاک‌سازی کارهای تکمیل‌شده',
    desc: 'تمام کارهای تیک‌خورده و تکمیل‌شده برای همیشه حذف می‌شوند.',
  },
  all: {
    title: 'پاک‌سازی کامل تمام کارها',
    desc: 'تمام کارهای ثبت‌شده در ماتریس آیزنهاور، تقویم و برنامه روزانه حذف شده و شمارنده‌ها به صفر برمی‌گردند.',
  },
  q1: {
    title: 'پاک‌سازی بخش مهم و فوری',
    desc: 'تمام کارهای بخش «مهم و فوری» حذف خواهند شد.',
  },
  q2: {
    title: 'پاک‌سازی بخش مهم و غیرفوری',
    desc: 'تمام کارهای بخش «مهم و غیرفوری» حذف خواهند شد.',
  },
  q3: {
    title: 'پاک‌سازی بخش غیرمهم و فوری',
    desc: 'تمام کارهای بخش «غیرمهم و فوری» حذف خواهند شد.',
  },
  q4: {
    title: 'پاک‌سازی بخش غیرمهم و غیرفوری',
    desc: 'تمام کارهای بخش «غیرمهم و غیرفوری» حذف خواهند شد.',
  },
};

export function SettingsPage() {
  const {
    profile,
    saveProfile,
    theme,
    setTheme,
    notifications,
    saveNotifications,
    tasks,
    clearTasks,
  } = useApp();

  const [nameInput, setNameInput] = useState(profile.name);
  const [roleInput, setRoleInput] = useState(profile.role);
  const [pendingClear, setPendingClear] = useState<ClearScope | null>(null);

  useEffect(() => {
    setNameInput(profile.name);
    setRoleInput(profile.role);
  }, [profile]);

  const completedCount = tasks.filter((t) => t.completed).length;
  const q1Count = tasks.filter((t) => t.quadrant === 'q1').length;
  const q2Count = tasks.filter((t) => t.quadrant === 'q2').length;
  const q3Count = tasks.filter((t) => t.quadrant === 'q3').length;
  const q4Count = tasks.filter((t) => t.quadrant === 'q4').length;

  const isDark = theme === 'dark';

  const themeBtnClass = (active: boolean) =>
    active
      ? 'inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md shadow-sm transition-all active:scale-[0.98] whitespace-nowrap'
      : 'inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-all active:scale-[0.98] whitespace-nowrap';

  return (
    <>
      <Header
        title="تنظیمات"
        subtitle="سفارشی‌سازی ظاهر، حساب کاربری، اعلان‌ها و مدیریت اطلاعات"
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-4xl w-full mx-auto flex flex-col gap-gutter-lg">
        {/* Profile Information */}
        <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              اطلاعات پروفایل
            </h2>
            <button
              type="button"
              onClick={() => saveProfile({ name: nameInput, role: roleInput })}
              className="px-3.5 py-1.5 rounded-md bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary font-label text-label-md hover:opacity-85 transition-opacity active:scale-[0.98] whitespace-nowrap"
            >
              ذخیره پروفایل
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                نام و نام خانوادگی
              </span>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                عنوان شغلی
              </span>
              <input
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                className="px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              />
            </label>
          </div>
        </section>

        {/* Theme & Language */}
        <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
            ظاهر و زبان
          </h2>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md py-2 border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <div>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                حالت نمایش (تم روشن و تاریک)
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                انتخاب تم مناسب برای محیط کار (ذخیره خودکار)
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={themeBtnClass(!isDark)}
              >
                <Icon name="light_mode" className="text-[18px]" />
                <span>حالت روشن</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={themeBtnClass(isDark)}
              >
                <Icon name="dark_mode" className="text-[18px]" />
                <span>حالت تاریک</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md py-2">
            <div>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                زبان رابط کاربری
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                چیدمان راست‌به‌چپ با تقویم جلالی
              </p>
            </div>
            <select
              defaultValue="fa"
              aria-label="زبان رابط کاربری"
              className="px-3.5 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-body text-body-md"
            >
              <option value="fa">فارسی (ایران)</option>
            </select>
          </div>
        </section>

        {/* Notification Preferences */}
        <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
          <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
            تنظیمات اعلان‌ها
          </h2>
          <label className="flex items-center justify-between cursor-pointer py-1">
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              یادآور مهلت کارهای مهم و فوری
            </span>
            <input
              type="checkbox"
              checked={notifications.urgent}
              onChange={(e) => saveNotifications({ ...notifications, urgent: e.target.checked })}
              className="w-4 h-4 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary focus:ring-light-primary"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer py-1">
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              گزارش خلاصه روزانه از دستیار آریا
            </span>
            <input
              type="checkbox"
              checked={notifications.aria}
              onChange={(e) => saveNotifications({ ...notifications, aria: e.target.checked })}
              className="w-4 h-4 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary focus:ring-light-primary"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer py-1">
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              هشدار ثبت عادت‌های شبانه
            </span>
            <input
              type="checkbox"
              checked={notifications.habits}
              onChange={(e) => saveNotifications({ ...notifications, habits: e.target.checked })}
              className="w-4 h-4 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary focus:ring-light-primary"
            />
          </label>
        </section>

        {/* Data Management */}
        <section className="p-gutter-lg rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-error/35 dark:border-dark-error/35 shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <div>
              <h2 className="font-headline text-title-lg text-light-error dark:text-dark-error">
                مدیریت اطلاعات و پاک‌سازی
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                پاک‌سازی کارها بدون تغییر در تنظیمات شخصی و ظاهر برنامه
              </p>
            </div>
            <div className="flex items-center gap-3 text-label-md font-label tabular-nums shrink-0">
              <span className="text-light-on-surface dark:text-dark-on-surface">
                کل کارها: {toFa(tasks.length)}
              </span>
              <span className="text-light-outline-variant dark:text-dark-outline-variant" aria-hidden="true">
                ·
              </span>
              <span className="text-light-success dark:text-dark-success">
                تکمیل‌شده: {toFa(completedCount)}
              </span>
            </div>
          </div>

          {/* Global Clear Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={() => setPendingClear('completed')}
              className="flex items-center justify-between p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60 hover:border-light-warning dark:hover:border-dark-warning text-right transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-9 h-9 rounded-md bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container flex items-center justify-center shrink-0">
                  <Icon name="cleaning_services" className="text-[20px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    پاک‌سازی کارهای تکمیل‌شده
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    حذف کارهای تیک‌خورده از ماتریس
                  </p>
                </div>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                {toFa(completedCount)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPendingClear('all')}
              className="flex items-center justify-between p-gutter-md rounded-md bg-light-error-container/35 dark:bg-dark-error-container/25 border border-light-error/40 dark:border-dark-error/40 hover:bg-light-error-container/55 dark:hover:bg-dark-error-container/40 text-right transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-9 h-9 rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-center justify-center shrink-0">
                  <Icon name="delete_forever" className="text-[20px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-title text-title-md text-light-error dark:text-dark-error">
                    پاک‌سازی کامل و حذف تمام کارها
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    حذف تمام کارهای ماتریس و بازگشت به صفر
                  </p>
                </div>
              </div>
              <span className="font-label text-label-sm text-light-error dark:text-dark-error tabular-nums shrink-0">
                {toFa(tasks.length)}
              </span>
            </button>
          </div>

          {/* Per-Quadrant Clear Actions */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              پاک‌سازی جداگانه بخش‌های ماتریس آیزنهاور
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              {[
                { key: 'q1' as ClearScope, label: 'پاک‌سازی مهم و فوری', count: q1Count, hover: 'hover:border-light-error dark:hover:border-dark-error', text: 'text-light-error dark:text-dark-error' },
                { key: 'q2' as ClearScope, label: 'پاک‌سازی مهم و غیرفوری', count: q2Count, hover: 'hover:border-light-purple dark:hover:border-dark-purple', text: 'text-light-purple dark:text-dark-purple' },
                { key: 'q3' as ClearScope, label: 'پاک‌سازی غیرمهم و فوری', count: q3Count, hover: 'hover:border-light-warning dark:hover:border-dark-warning', text: 'text-light-warning dark:text-dark-warning' },
                { key: 'q4' as ClearScope, label: 'پاک‌سازی غیرمهم و غیرفوری', count: q4Count, hover: 'hover:border-light-turquoise dark:hover:border-dark-turquoise', text: 'text-light-turquoise dark:text-dark-turquoise' },
              ].map((q) => (
                <button
                  key={q.key}
                  type="button"
                  onClick={() => setPendingClear(q.key)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 ${q.hover} transition-colors active:scale-[0.99]`}
                >
                  <span className={`font-label text-label-md ${q.text}`}>{q.label}</span>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {toFa(q.count)} مورد
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Confirmation Modal */}
      {pendingClear && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-scrim/55 dark:bg-dark-scrim/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={CLEAR_MESSAGES[pendingClear].title}
          onClick={() => setPendingClear(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-enter w-full max-w-md rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant shadow-2xl p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-start gap-gutter-sm">
              <span className="w-11 h-11 rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-center justify-center shrink-0">
                <Icon name="warning" className="text-[24px]" />
              </span>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {CLEAR_MESSAGES[pendingClear].title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {CLEAR_MESSAGES[pendingClear].desc}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/40 dark:border-dark-outline-variant/40 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              تنظیمات شخصی، نام پروفایل و حالت نمایش (تم تاریک/روشن) شما حفظ خواهند شد.
            </div>

            <div className="flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setPendingClear(null)}
                className="px-gutter-lg py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors"
              >
                لغو
              </button>
              <button
                type="button"
                onClick={() => {
                  clearTasks(pendingClear);
                  setPendingClear(null);
                }}
                className="px-gutter-lg py-2 rounded-md bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-label-lg hover:opacity-90 transition-opacity active:scale-[0.98]"
              >
                تأیید حذف
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
