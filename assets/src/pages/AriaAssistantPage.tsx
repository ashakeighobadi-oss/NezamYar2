import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../store/AppContext';
import type { ChatMessage } from '../types';
import { toFa } from '../utils/persian';

const SUGGESTIONS = [
  {
    icon: 'today',
    title: 'پیشنهاد برنامه امروز',
    subtitle: 'چیدمان زمان‌بندی بر اساس انرژی و اولویت',
    prompt: 'برنامه‌ریزی کارهای امروز بر اساس ماتریس آیزنهاور',
    border: 'border-light-purple/30 dark:border-dark-purple/30 hover:bg-light-purple-container/30 dark:hover:bg-dark-purple-container/25',
    iconColor: 'text-light-purple dark:text-dark-purple',
  },
  {
    icon: 'low_priority',
    title: 'اولویت‌بندی کارها',
    subtitle: 'تفکیک کارهای فوری و مهم در ماتریس',
    prompt: 'کارهای در انتظار من را اولویت‌بندی کن',
    border: 'border-light-turquoise/30 dark:border-dark-turquoise/30 hover:bg-light-turquoise-container/30 dark:hover:bg-dark-turquoise-container/25',
    iconColor: 'text-light-turquoise dark:text-dark-turquoise',
  },
  {
    icon: 'date_range',
    title: 'برنامه‌ریزی هفتگی',
    subtitle: 'تقسیم متوازن کارهای راهبردی در هفته',
    prompt: 'یک برنامه هفتگی متعادل برای هفته آینده پیشنهاد بده',
    border: 'border-light-navy/30 dark:border-dark-navy/30 hover:bg-light-navy-container/30 dark:hover:bg-dark-navy-container/25',
    iconColor: 'text-light-navy dark:text-dark-navy',
  },
];

function buildAriaReply(
  prompt: string,
  tasks: ReturnType<typeof useApp>['tasks'],
  habitsCount: number
): string {
  const pending = tasks.filter((t) => !t.completed);
  const q1 = pending.filter((t) => t.quadrant === 'q1');
  const q2 = pending.filter((t) => t.quadrant === 'q2');
  const q3 = pending.filter((t) => t.quadrant === 'q3');

  if (pending.length === 0) {
    return 'در حال حاضر هیچ کار در انتظاری ثبت نشده است. پیشنهاد می‌کنم ابتدا ۲ تا ۳ هدف اصلی امروز را در ماتریس آیزنهاور اضافه کنید تا بهترین زمان‌بندی را برایتان بچینم.';
  }

  if (prompt.includes('هفتگی') || prompt.includes('هفته')) {
    return `برای هفته پیش‌رو با توجه به ${toFa(pending.length)} کار باز شما: روزهای شنبه و یکشنبه را به ${toFa(q1.length)} کار مهم و فوری اختصاص دهید، دوشنبه تا چهارشنبه روزانه ۶۰ دقیقه برای ${toFa(q2.length)} هدف راهبردی (مهم و غیرفوری) کنار بگذارید و پنج‌شنبه را برای مرور عادت‌ها (${toFa(habitsCount)} عادت ثبت‌شده) و جمع‌بندی آزاد نگه دارید.`;
  }

  if (prompt.includes('اولویت') || prompt.includes('ماتریس')) {
    const first = q1[0] ?? q2[0] ?? pending[0];
    return `ترتیب پیشنهادی بر اساس ماتریس آیزنهاور: ابتدا «${first.title}» را تکمیل کنید. شما ${toFa(q1.length)} کار فوری و مهم، ${toFa(q2.length)} کار راهبردی برای برنامه‌ریزی و ${toFa(q3.length)} کار قابل واگذاری در صف دارید.`;
  }

  const top = q1[0] ?? pending[0];
  return `با توجه به ${toFa(pending.length)} کار در انتظار شما، پیشنهاد می‌کنم بازه صبح را با تمرکز کامل روی «${top.title}» شروع کنید، در بعدازظهر کارهای اجرایی و قابل واگذاری را جلو ببرید و عصر را به مرور اهداف بلندمدت و عادت‌های روزانه اختصاص دهید.`;
}

export function AriaAssistantPage() {
  const { tasks, habits, profile } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const firstName = useMemo(
    () => (profile.name.trim().split(/\s+/)[0] || 'دوست من'),
    [profile.name]
  );

  const pendingCount = useMemo(
    () => tasks.filter((t) => !t.completed).length,
    [tasks]
  );
  const q1PendingCount = useMemo(
    () => tasks.filter((t) => !t.completed && t.quadrant === 'q1').length,
    [tasks]
  );

  const welcomeMessage =
    tasks.length === 0
      ? `سلام ${firstName}! خوش اومدی. هنوز کاری در ماتریس آیزنهاور ثبت نکرده‌ای. می‌تونی اولین کارهایت را در ماتریس اضافه کنی یا همین‌جا از من بخواهی برای امروزت برنامه‌ریزی کنیم.`
      : `سلام ${firstName}! بر اساس وضعیت فعلی ماتریس آیزنهاور، ${toFa(pendingCount)} کار در انتظار داری که ${toFa(q1PendingCount)} مورد آن در بخش «مهم و فوری» قرار دارد. دوست داری از کجا شروع کنیم؟`;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length]);

  const sendPrompt = (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      createdAt: Date.now(),
    };
    const ariaMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'aria',
      text: buildAriaReply(text, tasks, habits.length),
      createdAt: Date.now() + 1,
    };
    setMessages((prev) => [...prev, userMsg, ariaMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <>
      <Header
        title="دستیار هوشمند آریا"
        subtitle="آماده برای برنامه‌ریزی و اولویت‌بندی کارهای شما"
        subtitleClassName="text-light-turquoise dark:text-dark-turquoise"
        leadingIcon={
          <div className="w-10 h-10 rounded-full bg-light-purple-container dark:bg-dark-purple-container text-light-on-purple-container dark:text-dark-on-purple-container flex items-center justify-center shrink-0">
            <Icon name="auto_awesome" className="text-[22px]" />
          </div>
        }
      />

      <main className="flex-1 p-gutter-md lg:p-gutter-xl max-w-5xl w-full mx-auto flex flex-col gap-gutter-lg justify-between">
        {/* Suggested Prompt Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {SUGGESTIONS.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => sendPrompt(s.prompt)}
              className={`text-right p-gutter-md rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border ${s.border} transition-all active:scale-[0.98] flex flex-col gap-1.5 shadow-sm ${
                idx === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <Icon name={s.icon} className={`text-[20px] ${s.iconColor}`} />
              <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {s.title}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {s.subtitle}
              </span>
            </button>
          ))}
        </section>

        {/* Chat Messages Area */}
        <section className="flex-1 flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm border border-light-outline-variant/60 dark:border-dark-outline-variant/50 shadow-sm min-h-[420px]">
          <div className="flex items-start gap-gutter-sm max-w-2xl">
            <div className="w-9 h-9 rounded-full bg-light-purple-container dark:bg-dark-purple-container text-light-on-purple-container dark:text-dark-on-purple-container flex items-center justify-center shrink-0">
              <Icon name="auto_awesome" className="text-[18px]" />
            </div>
            <div className="p-gutter-md rounded-lg rounded-tr-sm bg-light-surface-container-low dark:bg-dark-surface-container flex flex-col gap-2">
              <span className="font-label text-label-md text-light-purple dark:text-dark-purple">
                آریا · دستیار هوشمند
              </span>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                {welcomeMessage}
              </p>
            </div>
          </div>

          {messages.map((msg) =>
            msg.sender === 'user' ? (
              <div key={msg.id} className="flex items-start gap-gutter-sm max-w-2xl self-end">
                <div className="p-gutter-md rounded-lg rounded-tl-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary">
                  <p className="font-body text-body-md leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex items-start gap-gutter-sm max-w-2xl">
                <div className="w-9 h-9 rounded-full bg-light-purple-container dark:bg-dark-purple-container text-light-on-purple-container dark:text-dark-on-purple-container flex items-center justify-center shrink-0">
                  <Icon name="auto_awesome" className="text-[18px]" />
                </div>
                <div className="p-gutter-md rounded-lg rounded-tr-sm bg-light-surface-container-low dark:bg-dark-surface-container flex flex-col gap-2">
                  <span className="font-label text-label-md text-light-purple dark:text-dark-purple">
                    آریا · دستیار هوشمند
                  </span>
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                    {msg.text}
                  </p>
                </div>
              </div>
            )
          )}
          <div ref={bottomRef} />
        </section>

        {/* Chat Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-gutter-sm p-2.5 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-sm"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="پیام خود را به فارسی برای آریا بنویسید..."
            className="flex-1 px-3 py-2 bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-gutter-lg py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-95 active:scale-[0.98] transition-all shrink-0 whitespace-nowrap"
          >
            <span>ارسال</span>
            <Icon name="send" className="text-[18px]" />
          </button>
        </form>
      </main>
    </>
  );
}
