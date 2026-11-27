import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Home,
  Moon,
  SlidersHorizontal,
  Sun,
  Table2,
  X,
} from 'lucide-react';

export type LabMobileTab = 'none' | 'controls' | 'readings' | 'explain' | 'notes';

export interface LabShellProps {
  title: string;
  subtitle?: string;
  accentBgClass: string;
  icon: React.ReactNode;
  dark: boolean;
  onToggleDark: () => void;
  onGoHome: () => void;
  headerControls?: React.ReactNode;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onOpenReport?: () => void;
  sideControls?: React.ReactNode;
  sideReadings?: React.ReactNode;
  sideExplain?: React.ReactNode;
  sideNotes?: React.ReactNode;
  stageRef?: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}

export const LabShell: React.FC<LabShellProps> = ({
  title,
  subtitle,
  accentBgClass,
  icon,
  dark,
  onToggleDark,
  onGoHome,
  headerControls,
  isCompleted,
  onToggleComplete,
  onOpenReport,
  sideControls,
  sideReadings,
  sideExplain,
  sideNotes,
  stageRef,
  children,
}) => {
  const [desktopTab, setDesktopTab] = useState<'controls' | 'readings' | 'explain' | 'notes'>('controls');
  const [mobileSheet, setMobileSheet] = useState<LabMobileTab>('none');

  const rawTabs: Array<{
    id: 'controls' | 'readings' | 'explain' | 'notes';
    label: string;
    icon: React.ReactNode;
    available: boolean;
  }> = [
    { id: 'controls', label: 'التحكم', icon: <SlidersHorizontal className="w-3.5 h-3.5" />, available: Boolean(sideControls) },
    { id: 'readings', label: 'القياسات', icon: <Table2 className="w-3.5 h-3.5" />, available: Boolean(sideReadings) },
    { id: 'explain', label: 'الشرح', icon: <BookOpen className="w-3.5 h-3.5" />, available: Boolean(sideExplain) },
    { id: 'notes', label: 'الملاحظات', icon: <FileText className="w-3.5 h-3.5" />, available: Boolean(sideNotes) },
  ];
  const tabs = rawTabs.filter((t) => t.available);

  const renderTabBody = (tabId: 'controls' | 'readings' | 'explain' | 'notes') => {
    if (tabId === 'controls') return sideControls;
    if (tabId === 'readings') return sideReadings;
    if (tabId === 'explain') return sideExplain;
    return sideNotes;
  };

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Unified Safe-Area Header */}
      <header
        className={`no-print safe-top-header flex min-h-12 shrink-0 flex-wrap items-center justify-between gap-2 text-white select-none shadow-xs ${accentBgClass}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onGoHome}
            title="العودة إلى الرئيسية (office_lab)"
            className="flex h-8 items-center gap-1.5 rounded-lg bg-white/15 px-2.5 text-xs font-bold whitespace-nowrap transition-colors hover:bg-white/25 cursor-pointer shrink-0"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">الرئيسية</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 shrink-0">
              {icon}
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-xs sm:text-sm font-extrabold leading-tight">{title}</h1>
              {subtitle && (
                <div className="hidden md:block truncate text-[11px] text-white/80 leading-tight">
                  {subtitle}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Center/Left Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {headerControls}

          {onToggleComplete && (
            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
              title="تسجيل التجربة كمُنجزة في متصفحك"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isCompleted ? 'مُنجزة' : 'إتمام'}</span>
            </button>
          )}

          {onOpenReport && (
            <button
              type="button"
              onClick={onOpenReport}
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-white/15 px-2.5 text-xs font-semibold whitespace-nowrap transition-colors hover:bg-white/25 cursor-pointer"
              title="طباعة أو معاينة تقرير التجربة"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">التقرير</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={dark ? 'الوضع الفاتح' : 'الوضع الداكن'}
            title={dark ? 'الوضع الفاتح' : 'الوضع الداكن'}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/12 transition-colors hover:bg-white/22 cursor-pointer shrink-0"
          >
            {dark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content Area: Stage + Desktop Side Panel */}
      <main className="relative flex flex-1 min-h-0 overflow-hidden">
        {/* Interactive Stage */}
        <section className="relative flex-1 min-w-0 min-h-0 overflow-hidden bg-slate-50 dark:bg-slate-900">
          <div ref={stageRef} className="w-full h-full">
            {children}
          </div>
        </section>

        {/* Desktop Side Panel (>= 900px) */}
        {tabs.length > 0 && (
          <aside className="no-print hidden lg:flex w-[360px] xl:w-[390px] shrink-0 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 min-h-0">
            <div className="flex shrink-0 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-1 gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDesktopTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 px-2 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    desktopTab === tab.id
                      ? 'bg-slate-900 text-white dark:bg-sky-600'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto xl-scroll p-3.5 space-y-3">
              {renderTabBody(desktopTab)}
            </div>
          </aside>
        )}

        {/* Mobile / Tablet Slide-Up Drawer (< 1024px) */}
        {mobileSheet !== 'none' && tabs.length > 0 && (
          <div className="no-print lg:hidden absolute inset-x-0 bottom-0 z-30 flex max-h-[68dvh] flex-col rounded-t-2xl border-t border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-3.5 py-2.5 shrink-0">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobileSheet(tab.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold whitespace-nowrap cursor-pointer ${
                      mobileSheet === tab.id
                        ? 'bg-slate-900 text-white dark:bg-sky-600'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setMobileSheet('none')}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer shrink-0"
                aria-label="إغلاق اللوحة"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto xl-scroll p-3.5 space-y-3">
              {renderTabBody(mobileSheet as 'controls' | 'readings' | 'explain' | 'notes')}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Tab Bar (< 1024px) */}
      {tabs.length > 0 && (
        <nav className="no-print lg:hidden safe-bottom-bar flex shrink-0 items-center justify-around gap-1 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pt-1">
          {tabs.map((tab) => {
            const active = mobileSheet === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMobileSheet(active ? 'none' : tab.id)}
                className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-sky-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};
