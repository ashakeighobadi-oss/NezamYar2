import { Icon } from './components/Icon';
import { Sidebar } from './components/Sidebar';
import { TaskModal } from './components/TaskModal';
import { AriaAssistantPage } from './pages/AriaAssistantPage';
import { CalendarPage } from './pages/CalendarPage';
import { DailyPlannerPage } from './pages/DailyPlannerPage';
import { DashboardPage } from './pages/DashboardPage';
import { EisenhowerMatrixPage } from './pages/EisenhowerMatrixPage';
import { HabitsPage } from './pages/HabitsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { AppProvider, useApp } from './store/AppContext';

function AppShell() {
  const { activePage, toastMessage } = useApp();

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'matrix':
        return <EisenhowerMatrixPage />;
      case 'planner':
        return <DailyPlannerPage />;
      case 'calendar':
        return <CalendarPage />;
      case 'assistant':
        return <AriaAssistantPage />;
      case 'habits':
        return <HabitsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
    }
  };

  return (
    <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {renderPage()}
      </div>

      <TaskModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 p-3.5 rounded-md bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container font-label text-label-md flex items-center gap-2 shadow-lg modal-enter"
        >
          <Icon name="check_circle" className="text-[18px]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
