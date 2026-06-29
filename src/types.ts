export type SubjectType = 'Biology' | 'Chemistry' | 'Physics' | 'English' | 'Logical Reasoning';

export interface Topic {
  id: string;
  name: string;
  syllabusCovered: string[];
}

export interface Chapter {
  id: string;
  subject: SubjectType;
  name: string;
  weightage: string; // e.g. "34%" or estimated questions in final
  keyTopics: string[];
  formulas?: string[]; // Physics/Chemistry equations
  cheatSheetSummary: string; // Short study helper summary for quick revision
  subsections?: string[];
}

export interface Question {
  id: string;
  subject: SubjectType;
  chapterId: string;
  chapterName: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface QuizAttempt {
  id: string;
  date: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  subjectsParticipated: SubjectType[];
  chaptersParticipated: string[];
  durationSeconds: number;
  mode: 'Practice' | 'Exam';
}

export interface SubjectStats {
  correct: number;
  total: number;
}

export interface UserStats {
  quizzesTaken: number;
  averagePercentage: number;
  subjectPerformance: Record<SubjectType, SubjectStats>;
  chapterChecklist: Record<string, 'Unread' | 'In Progress' | 'Mastered'>;
  scoreHistory: QuizAttempt[];
  bookmarkedQuestionIds: string[];
}
