import type { Quadrant, TimeBlock } from '../types';

export const TODAY_DAY = 11;
export const TODAY_MONTH = 'دی';
export const TODAY_YEAR = '۱۴۰۵';
export const TODAY_FULL_LABEL = 'پنج‌شنبه ۱۱ دی ۱۴۰۵';
export const TODAY_SHORT_LABEL = 'امروز: ۱۱ دی';

export const JALALI_MONTHS = ['دی', 'بهمن', 'اسفند'] as const;
export const JALALI_YEARS = ['۱۴۰۵', '۱۴۰۶'] as const;
export const TASK_CATEGORIES = [
  'پروژه نظم‌یار',
  'کاری',
  'شخصی',
  'یادگیری',
  'سلامت',
  'مدیریت',
  'محصول',
] as const;

export const WEEKDAY_FULL = [
  'شنبه',
  'یکشنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنج‌شنبه',
  'جمعه',
] as const;

export const HABIT_DAY_LABELS = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] as const;

export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export function toEnDigits(value: string): string {
  return value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'س‌ا';
  if (parts.length === 1) return parts[0].slice(0, 1);
  return `${parts[0].slice(0, 1)}\u200c${parts[parts.length - 1].slice(0, 1)}`;
}

export function getQuadrantFromFlags(isImportant: boolean, isUrgent: boolean): Quadrant {
  if (isImportant && isUrgent) return 'q1';
  if (isImportant && !isUrgent) return 'q2';
  if (!isImportant && isUrgent) return 'q3';
  return 'q4';
}

export function getQuadrantFlags(quadrant: Quadrant): { isImportant: boolean; isUrgent: boolean } {
  return {
    isImportant: quadrant === 'q1' || quadrant === 'q2',
    isUrgent: quadrant === 'q1' || quadrant === 'q3',
  };
}

export function getPriorityForQuadrant(quadrant: Quadrant): string {
  if (quadrant === 'q1') return 'بالا';
  if (quadrant === 'q2') return 'متوسط';
  return 'عادی';
}

export interface QuadrantMeta {
  key: Quadrant;
  title: string;
  shortTitle: string;
  subtitle: string;
  previewText: string;
  icon: string;
  emptyText: string;
}

export const QUADRANT_META: Record<Quadrant, QuadrantMeta> = {
  q1: {
    key: 'q1',
    title: 'مهم و فوری: همین الان انجام بده.',
    shortTitle: 'مهم و فوری',
    subtitle: 'بحرانی و دارای مهلت نزدیک',
    previewText: 'جایگاه در ماتریس: مهم و فوری — همین الان انجام بده.',
    icon: 'bolt',
    emptyText: 'هیچ کار فوری و مهمی ثبت نشده است.',
  },
  q2: {
    key: 'q2',
    title: 'مهم و غیرفوری: برنامه‌ریزی کن.',
    shortTitle: 'برنامه‌ریزی',
    subtitle: 'اهداف راهبردی و رشد بلندمدت',
    previewText: 'جایگاه در ماتریس: مهم و غیرفوری — برنامه‌ریزی کن.',
    icon: 'event',
    emptyText: 'هنوز هدف یا برنامه‌ای اینجا نیست.',
  },
  q3: {
    key: 'q3',
    title: 'غیرمهم و فوری: واگذار کن.',
    shortTitle: 'واگذاری',
    subtitle: 'کارهای زمان‌گیر قابل تفویض',
    previewText: 'جایگاه در ماتریس: غیرمهم و فوری — واگذار کن.',
    icon: 'forward_to_inbox',
    emptyText: 'موردی برای واگذاری ثبت نشده است.',
  },
  q4: {
    key: 'q4',
    title: 'غیرمهم و غیرفوری: حذف کن.',
    shortTitle: 'حذف',
    subtitle: 'موارد کم‌اثر یا وقت‌گیر',
    previewText: 'جایگاه در ماتریس: غیرمهم و غیرفوری — حذف کن.',
    icon: 'spa',
    emptyText: 'این بخش کاملاً خالی و تمیز است.',
  },
};

export interface TimeBlockMeta {
  key: TimeBlock;
  title: string;
  range: string;
  badge: string;
  icon: string;
  emptyText: string;
}

export const TIME_BLOCK_META: Record<TimeBlock, TimeBlockMeta> = {
  morning: {
    key: 'morning',
    title: 'صبح',
    range: '۰۸:۰۰ تا ۱۲:۰۰',
    badge: 'اوج تمرکز',
    icon: 'wb_sunny',
    emptyText: 'برنامه صبح شما خالی است',
  },
  afternoon: {
    key: 'afternoon',
    title: 'بعدازظهر',
    range: '۱۲:۰۰ تا ۱۷:۰۰',
    badge: 'اجرایی',
    icon: 'light_mode',
    emptyText: 'برنامه بعدازظهر شما خالی است',
  },
  evening: {
    key: 'evening',
    title: 'عصر و شب',
    range: '۱۷:۰۰ تا ۲۱:۰۰',
    badge: 'شخصی',
    icon: 'nights_stay',
    emptyText: 'برنامه عصر و شب شما خالی است',
  },
};
