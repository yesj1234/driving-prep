import React, { useEffect, useState } from 'react';
import { BookOpen, Bus, Calendar, Car, ShieldAlert, WifiOff } from 'lucide-react';
import { DashboardTab } from './components/DashboardTab';
import { QuizTab } from './components/QuizTab';
import { ReferenceTab } from './components/ReferenceTab';
import { ShuttleTab } from './components/ShuttleTab';
import { MOCK_TESTS } from './data/mockTests';
import { Question, UserProgress } from './types';

const STORAGE_KEY = 'sg_driving_prep_v1';

const DEFAULT_PROGRESS: UserProgress = {
  examDate: '2026-12-29',
  checkedPrepIds: [],
  checkedDayIds: [],
  wrongKeys: [],
  masteredKeys: [],
  bookmarks: [],
  attempts: [],
  answeredMap: {},
};

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

type TabKey = 'dashboard' | 'quiz' | 'shuttle' | 'reference';

export function App() {
  const [tab, setTab] = useState<TabKey>('dashboard');
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [isOffline, setIsOffline] = useState<boolean>(() => !navigator.onLine);
  const [offlineReady, setOfflineReady] = useState<boolean>(false);
  const [activeSession, setActiveSession] = useState<{
    testId: string;
    mode: 'study' | 'exam';
    title: string;
    questions: Array<Question & { sourceTestId: string }>;
  } | null>(null);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(() => setOfflineReady(true)).catch(() => {});
      const onMsg = (ev: MessageEvent) => {
        if (ev.data?.type === 'OFFLINE_READY') setOfflineReady(true);
      };
      navigator.serviceWorker.addEventListener('message', onMsg);
      return () => {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
        navigator.serviceWorker.removeEventListener('message', onMsg);
      };
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress]);

  const handleStartSession = (
    testId: string,
    mode: 'study' | 'exam',
    customQuestions?: Array<Question & { sourceTestId: string }>,
    customTitle?: string
  ) => {
    if (customQuestions) {
      setActiveSession({
        testId,
        mode,
        title: customTitle ?? testId,
        questions: customQuestions,
      });
    } else {
      const found = MOCK_TESTS.find((t) => t.id === testId);
      if (!found) return;
      setActiveSession({
        testId: found.id,
        mode,
        title: found.title,
        questions: found.questions.map((q) => ({ ...q, sourceTestId: found.id })),
      });
    }
    setTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordAnswer = (key: string, selected: number[], correct: boolean) => {
    setProgress((prev) => {
      const wrongSet = new Set(prev.wrongKeys);
      const masteredSet = new Set(prev.masteredKeys);
      if (!correct) {
        wrongSet.add(key);
        masteredSet.delete(key);
      } else if (wrongSet.has(key)) {
        masteredSet.add(key);
      }
      return {
        ...prev,
        wrongKeys: Array.from(wrongSet),
        masteredKeys: Array.from(masteredSet),
        answeredMap: {
          ...prev.answeredMap,
          [key]: { selected, correct },
        },
      };
    });
  };

  const handleRemoveWrong = (key: string) => {
    setProgress((prev) => ({
      ...prev,
      wrongKeys: prev.wrongKeys.filter((k) => k !== key),
    }));
  };

  const handleToggleBookmark = (key: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(key);
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((k) => k !== key) : [...prev.bookmarks, key],
      };
    });
  };

  const handleFinishAttempt = (
    testId: string,
    mode: 'study' | 'exam',
    correctCount: number,
    totalCount: number,
    score: number
  ) => {
    setProgress((prev) => ({
      ...prev,
      attempts: [
        ...prev.attempts,
        {
          testId,
          mode,
          correctCount,
          totalCount,
          score,
          passed2: score >= 60,
          passed1: score >= 70,
          timestamp: new Date().toISOString(),
        },
      ],
    }));
  };

  const isFocusQuiz = tab === 'quiz' && Boolean(activeSession);

  const navItems: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
    { key: 'dashboard', label: '홈', icon: <Calendar size={19} /> },
    { key: 'quiz', label: '학습', icon: <BookOpen size={19} /> },
    { key: 'shuttle', label: '셔틀', icon: <Bus size={19} /> },
    { key: 'reference', label: '표지·기능', icon: <ShieldAlert size={19} /> },
  ];

  return (
    <div className={`app-shell ${isFocusQuiz ? 'focus-mode' : ''}`}>
      {!isFocusQuiz && (
        <header className="top-header">
          <div className="top-header-inner">
            <div className="brand" onClick={() => setTab('dashboard')}>
              <div className="brand-icon">
                <Car size={20} color="#fff" />
              </div>
              <div>
                <div className="brand-title">면허합격</div>
                <div className="brand-sub">
                  서울광명 · 2종 자동
                  {isOffline ? ' · 오프라인' : offlineReady ? ' · 오프라인 준비됨' : ''}
                </div>
              </div>
            </div>

            {isOffline && (
              <span className="badge badge-gold">
                <WifiOff size={12} /> 오프라인
              </span>
            )}

            <nav className="desktop-nav">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  className={`nav-btn ${tab === item.key ? 'active' : ''}`}
                  onClick={() => setTab(item.key)}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </header>
      )}

      <main className={`main-content ${isFocusQuiz ? 'focus-content' : ''}`}>
        {tab === 'dashboard' && (
          <DashboardTab
            tests={MOCK_TESTS}
            progress={progress}
            onChangeExamDate={(examDate) => setProgress((p) => ({ ...p, examDate }))}
            onTogglePrep={(id) =>
              setProgress((p) => ({
                ...p,
                checkedPrepIds: p.checkedPrepIds.includes(id)
                  ? p.checkedPrepIds.filter((x) => x !== id)
                  : [...p.checkedPrepIds, id],
              }))
            }
            onToggleDay={(id) =>
              setProgress((p) => ({
                ...p,
                checkedDayIds: p.checkedDayIds.includes(id)
                  ? p.checkedDayIds.filter((x) => x !== id)
                  : [...p.checkedDayIds, id],
              }))
            }
            onStartTest={(testId, mode) => handleStartSession(testId, mode)}
            onGoTab={(t) => setTab(t)}
          />
        )}

        {tab === 'quiz' && (
          <QuizTab
            tests={MOCK_TESTS}
            progress={progress}
            activeSession={activeSession}
            onStartSession={handleStartSession}
            onExitSession={() => setActiveSession(null)}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
            onRemoveWrong={handleRemoveWrong}
            onFinishAttempt={handleFinishAttempt}
          />
        )}

        {tab === 'shuttle' && <ShuttleTab />}
        {tab === 'reference' && <ReferenceTab />}
      </main>

      {!isFocusQuiz && (
        <nav className="mobile-nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`mobile-nav-btn ${tab === item.key ? 'active' : ''}`}
              onClick={() => setTab(item.key)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
export default App;
