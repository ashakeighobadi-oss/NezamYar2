import { useApp } from '../store/AppContext';
import type { PageId } from '../types';
import { getInitials } from '../utils/persian';
import { Icon } from './Icon';

interface NavItem {
  id: PageId;
  label: string;
  icon: string;
  accent?: 'purple';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'داشبورد', icon: 'dashboard' },
  { id: 'matrix', label: 'ماتریس آیزنهاور', icon: 'grid_view' },
  { id: 'planner', label: 'برنامه روزانه', icon: 'view_timeline' },
  { id: 'calendar', label: 'تقویم', icon: 'calendar_month' },
  { id: 'assistant', label: 'دستیار هوشمند آریا', icon: 'auto_awesome', accent: 'purple' },
  { id: 'habits', label: 'عادت‌ها', icon: 'check_circle' },
  { id: 'reports', label: 'گزارش‌ها', icon: 'bar_chart' },
  { id: 'settings', label: 'تنظیمات', icon: 'settings' },
];

function BrandLogo() {
  return (
    <div className="w-10 h-10 rounded-md bg-light-primary-container dark:bg-dark-primary-container flex items-center justify-center shrink-0 shadow-sm">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="2" fill="#FFFFFF" />
        <rect x="13" y="3" width="8" height="8" rx="2" fill="#52DBCB" />
        <rect x="3" y="13" width="8" height="8" rx="2" fill="#D3BBFF" />
        <rect x="13" y="13" width="8" height="8" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
      </svg>
    </div>
  );
}

export function Sidebar() {
  const {
    activePage,
    setActivePage,
    sidebarCollapsed,
    toggleSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    theme,
    toggleTheme,
    profile,
  } = useApp();

  const isDark = theme === 'dark';

  const getNavButtonClasses = (item: NavItem, isActive: boolean, collapsed: boolean) => {
    const base = `w-full flex items-center gap-gutter-sm px-3 py-2.5 rounded-md font-label text-label-lg transition-colors whitespace-nowrap shrink-0 ${
      collapsed ? 'justify-center px-0' : ''
    }`;
    if (isActive) {
      if (item.accent === 'purple') {
        return `${base} bg-light-purple dark:bg-dark-purple text-light-on-purple dark:text-dark-on-purple shadow-sm`;
      }
      return `${base} bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm`;
    }
    if (item.accent === 'purple') {
      return `${base} text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-purple-container/45 dark:hover:bg-dark-purple-container/35 hover:text-light-purple dark:hover:text-dark-purple`;
    }
    return `${base} text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface`;
  };

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col justify-between shrink-0 min-h-screen sticky top-0 h-screen bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-l border-light-outline-variant/60 dark:border-dark-outline-variant/60 p-gutter-md transition-[width,background-color] duration-240 ease-surface-enter ${
          sidebarCollapsed ? 'w-[80px]' : 'w-[264px]'
        }`}
      >
        <div className="flex flex-col gap-gutter-lg">
          <div
            className={`flex items-center px-2 py-1 ${
              sidebarCollapsed ? 'flex-col justify-center gap-2.5' : 'justify-between gap-gutter-sm'
            }`}
          >
            <button
              type="button"
              onClick={() => setActivePage('dashboard')}
              className="flex items-center gap-gutter-sm text-right"
            >
              <BrandLogo />
              {!sidebarCollapsed && (
                <div className="flex flex-col">
                  <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface leading-tight whitespace-nowrap">
                    نظم‌یار
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                    برنامه‌ریز هوشمند
                  </span>
                </div>
              )}
            </button>
            <button
              type="button"
              onClick={toggleSidebarCollapsed}
              aria-label={sidebarCollapsed ? 'باز کردن منو' : 'جمع کردن منو'}
              className="w-8 h-8 rounded-md flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0"
            >
              <Icon name={sidebarCollapsed ? 'menu' : 'menu_open'} className="text-[20px]" />
            </button>
          </div>

          <nav aria-label="منوی اصلی" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={sidebarCollapsed ? item.label : undefined}
                  onClick={() => setActivePage(item.id)}
                  className={getNavButtonClasses(item, isActive, sidebarCollapsed)}
                >
                  <Icon
                    name={item.icon}
                    filled={isActive}
                    className={`text-[21px] shrink-0 ${
                      !isActive && item.accent === 'purple'
                        ? 'text-light-purple dark:text-dark-purple'
                        : ''
                    }`}
                  />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="تغییر حالت تاریک و روشن"
            className={`flex items-center gap-gutter-sm px-3 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high border border-light-outline-variant/50 dark:border-dark-outline-variant/50 font-label text-label-md transition-colors active:scale-[0.98] ${
              sidebarCollapsed ? 'justify-center px-0' : 'justify-start'
            }`}
          >
            <Icon
              name={isDark ? 'light_mode' : 'dark_mode'}
              className="text-[20px] text-light-primary dark:text-dark-primary shrink-0"
            />
            {!sidebarCollapsed && (
              <span className="whitespace-nowrap">{isDark ? 'حالت روشن' : 'حالت تاریک'}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActivePage('settings')}
            className={`pt-gutter-md border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center gap-gutter-sm px-2 text-right hover:opacity-90 transition-opacity ${
              sidebarCollapsed ? 'justify-center px-0' : ''
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-light-navy-container dark:bg-dark-navy-container text-light-on-navy-container dark:text-dark-on-navy-container flex items-center justify-center font-headline text-title-md shrink-0">
              {getInitials(profile.name)}
            </div>
            {!sidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                  {profile.name}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {profile.role}
                </span>
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="منوی موبایل"
        >
          <div
            className="fixed inset-0 bg-light-scrim/50 dark:bg-dark-scrim/70 transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative mr-0 ml-auto w-72 max-w-[82vw] min-h-screen bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-l border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-gutter-lg">
                <div className="flex items-center gap-gutter-sm">
                  <BrandLogo />
                  <span className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    نظم‌یار
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="بستن منو"
                  className="w-10 h-10 rounded-md flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
                >
                  <Icon name="close" className="text-[20px]" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePage(item.id)}
                      className={getNavButtonClasses(item, isActive, false)}
                    >
                      <Icon
                        name={item.icon}
                        filled={isActive}
                        className={`text-[20px] shrink-0 ${
                          !isActive && item.accent === 'purple'
                            ? 'text-light-purple dark:text-dark-purple'
                            : ''
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-md"
              >
                <Icon name="contrast" className="text-[19px]" />
                <span>تغییر حالت تاریک و روشن</span>
              </button>
              <div className="flex items-center gap-gutter-sm px-1">
                <div className="w-9 h-9 rounded-full bg-light-navy-container dark:bg-dark-navy-container text-light-on-navy-container dark:text-dark-on-navy-container flex items-center justify-center font-headline text-title-md shrink-0">
                  {getInitials(profile.name)}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-md truncate text-light-on-surface dark:text-dark-on-surface">
                    {profile.name}
                  </span>
                  <span className="font-body text-body-sm truncate text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
