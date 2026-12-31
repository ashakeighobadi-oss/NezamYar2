import type { ReactNode } from 'react';
import { useApp } from '../store/AppContext';
import { Icon } from './Icon';

interface HeaderProps {
  title: string;
  subtitle: string;
  subtitleClassName?: string;
  leadingIcon?: ReactNode;
  extraControls?: ReactNode;
  primaryAction?: {
    label: string;
    icon: string;
    onClick: () => void;
  };
}

export function Header({
  title,
  subtitle,
  subtitleClassName = 'text-light-on-surface-variant dark:text-dark-on-surface-variant',
  leadingIcon,
  extraControls,
  primaryAction,
}: HeaderProps) {
  const { setMobileMenuOpen, theme, toggleTheme } = useApp();
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 px-gutter-md lg:px-gutter-xl py-3.5 flex items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-sm min-w-0">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="باز کردن منو"
          className="lg:hidden w-10 h-10 rounded-md flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high shrink-0"
        >
          <Icon name="menu" className="text-[22px]" />
        </button>
        {leadingIcon}
        <div className="flex flex-col min-w-0">
          <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface truncate">
            {title}
          </h1>
          <p className={`font-body text-body-sm truncate ${subtitleClassName}`}>
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
        {extraControls}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="تغییر تم روشن و تاریک"
          className="w-10 h-10 rounded-md border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0"
        >
          <Icon name={isDark ? 'light_mode' : 'dark_mode'} className="text-[20px]" />
        </button>

        {primaryAction && (
          <button
            type="button"
            onClick={primaryAction.onClick}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          >
            <Icon name={primaryAction.icon} className="text-[20px]" />
            <span className="hidden sm:inline">{primaryAction.label}</span>
          </button>
        )}
      </div>
    </header>
  );
}
