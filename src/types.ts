export type QuestionType = 'text' | 'photo' | 'illustration' | 'sign' | 'video_ref';

export interface Question {
  num: number;
  bankNo: string;
  question: string;
  conditions?: string[];
  choices: string[];
  answers: number[]; // 1-indexed
  multiSelect: boolean;
  type: QuestionType;
  imagePage: string | null;
  cropBox?: [number, number, number, number] | null;
  cropImage?: string | null; // relative path like "images/crops/test1_q26.jpg"
  explanation: string;
}

export interface MockTest {
  id: string;
  stage: string;
  title: string;
  subtitle: string;
  recommendedDate: string;
  questions: Question[];
}

export interface TestAttemptRecord {
  testId: string;
  score: number; // 0..100
  correctCount: number;
  totalCount: number;
  passed2: boolean; // >= 60
  passed1: boolean; // >= 70
  timestamp: string;
  mode: 'study' | 'exam';
}

export interface UserProgress {
  examDate: string; // '2026-12-28' | '2026-12-29' | '2026-12-30' | '2026-12-31'
  checkedPrepIds: string[];
  checkedDayIds: string[];
  wrongKeys: string[]; // `${testId}:${num}`
  masteredKeys: string[]; // `${testId}:${num}`
  bookmarks: string[]; // `${testId}:${num}`
  attempts: TestAttemptRecord[];
  answeredMap: Record<string, { selected: number[]; correct: boolean }>;
}
