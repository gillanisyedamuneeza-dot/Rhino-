import React, { useState, useEffect } from 'react';
import { SubjectType, Chapter, Question, UserStats, QuizAttempt, SubjectStats } from './types';
import { PMDC_CHAPTERS } from './data/chapters';
import { PMDC_QUESTIONS } from './data/questions';

import SyllabusView from './components/SyllabusView';
import QuizConfig from './components/QuizConfig';
import QuizActive from './components/QuizActive';
import BookmarksView from './components/BookmarksView';
import AnalyticsView from './components/AnalyticsView';

import { BookOpen, Sliders, Bookmark, BarChart, GraduationCap, RefreshCw, CheckCircle2, XCircle, ArrowLeft, RotateCcw, Award, ChevronRight, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Help helper for initial empty subject stats
const INITIAL_SUBJECT_STATS: Record<SubjectType, SubjectStats> = {
  Biology: { correct: 0, total: 0 },
  Chemistry: { correct: 0, total: 0 },
  Physics: { correct: 0, total: 0 },
  English: { correct: 0, total: 0 },
  'Logical Reasoning': { correct: 0, total: 0 },
};

export default function App() {
  // Current Navigation Tab
  // Options: 'syllabus' | 'generator' | 'bookmarks' | 'analytics'
  const [activeTab, setActiveTab] = useState<'syllabus' | 'generator' | 'bookmarks' | 'analytics'>('syllabus');

  // State loaded from localStorage
  const [chapterStatus, setChapterStatus] = useState<Record<string, 'Unread' | 'In Progress' | 'Mastered'>>({});
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [scoreHistory, setScoreHistory] = useState<QuizAttempt[]>([]);
  const [subjectPerf, setSubjectPerf] = useState<Record<SubjectType, SubjectStats>>(INITIAL_SUBJECT_STATS);

  // Active Test states
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<Question[] | null>(null);
  const [quizMode, setQuizMode] = useState<'Practice' | 'Exam'>('Practice');
  const [quizTimerMinutes, setQuizTimerMinutes] = useState<number>(0);
  const [quickQuizChapterId, setQuickQuizChapterId] = useState<string | null>(null);

  // Post-quiz Review states
  const [completedQuizResults, setCompletedQuizResults] = useState<{
    questions: Question[];
    answers: Record<string, number>;
    correctCount: number;
    totalCount: number;
    percentage: number;
    durationSeconds: number;
    mode: 'Practice' | 'Exam';
  } | null>(null);

  // Load persistent stats
  useEffect(() => {
    try {
      const storedChecklist = localStorage.getItem('mdcat2026_checklist');
      if (storedChecklist) setChapterStatus(JSON.parse(storedChecklist));

      const storedBookmarks = localStorage.getItem('mdcat2026_bookmarks');
      if (storedBookmarks) setBookmarkedIds(JSON.parse(storedBookmarks));

      const storedHistory = localStorage.getItem('mdcat2026_attempts');
      if (storedHistory) setScoreHistory(JSON.parse(storedHistory));

      const storedSubjectPerf = localStorage.getItem('mdcat2026_subject_stats');
      if (storedSubjectPerf) setSubjectPerf(JSON.parse(storedSubjectPerf));
    } catch (e) {
      console.error('Failed to parse storage datasets', e);
    }
  }, []);

  // Update Status for specific Chapter
  const handleUpdateChapterStatus = (chId: string, status: 'Unread' | 'In Progress' | 'Mastered') => {
    const updated = { ...chapterStatus, [chId]: status };
    setChapterStatus(updated);
    localStorage.setItem('mdcat2026_checklist', JSON.stringify(updated));
  };

  // Toggle bookmark function
  const handleToggleBookmark = (qId: string) => {
    setBookmarkedIds((prev) => {
      const updated = prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId];
      localStorage.setItem('mdcat2026_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemoveBookmarkDirect = (qId: string) => {
    const updated = bookmarkedIds.filter((id) => id !== qId);
    setBookmarkedIds(updated);
    localStorage.setItem('mdcat2026_bookmarks', JSON.stringify(updated));
  };

  // Handle building new quiz pool based on selections
  const handleStartCustomQuiz = (config: {
    selectedChapters: string[];
    selectedSubjects: SubjectType[];
    questionCount: number;
    timeLimitMinutes: number;
    mode: 'Practice' | 'Exam';
  }) => {
    // 1. Gather all questions matching criteria
    let matchedPool = PMDC_QUESTIONS;

    if (config.selectedChapters.length > 0) {
      matchedPool = PMDC_QUESTIONS.filter((q) => config.selectedChapters.includes(q.chapterId));
    } else {
      matchedPool = PMDC_QUESTIONS.filter((q) => config.selectedSubjects.includes(q.subject));
    }

    if (matchedPool.length === 0) {
      // Fallback to all questions if none match
      matchedPool = PMDC_QUESTIONS;
    }

    // Shuffle pool
    const shuffled = [...matchedPool].sort(() => Math.random() - 0.5);

    // Pick top sizing limit
    const finalSelection = shuffled.slice(0, Math.min(config.questionCount, shuffled.length));

    // Clear any existing session reviews
    setCompletedQuizResults(null);
    setQuickQuizChapterId(null);

    // Set Active Quiz States
    setActiveQuizQuestions(finalSelection);
    setQuizMode(config.mode);
    setQuizTimerMinutes(config.timeLimitMinutes);
  };

  // Quick Chapter quiz helper
  const handleLaunchQuickChapterQuiz = (chapterId: string) => {
    setQuickQuizChapterId(chapterId);
    setActiveTab('generator');
  };

  // Launch test strictly on bookmarked questions
  const handlePracticeBookmarksOnly = () => {
    if (bookmarkedIds.length === 0) return;

    const matchedPool = PMDC_QUESTIONS.filter((q) => bookmarkedIds.includes(q.id));
    if (matchedPool.length === 0) return;

    setCompletedQuizResults(null);
    setQuickQuizChapterId(null);

    setActiveQuizQuestions(matchedPool);
    setQuizMode('Practice');
    setQuizTimerMinutes(0); // relax practice
  };

  // Submit test and calculate metrics
  const handleCompleteActiveQuiz = (results: {
    correctCount: number;
    totalCount: number;
    percentage: number;
    answers: Record<string, number>;
    durationSeconds: number;
  }) => {
    if (!activeQuizQuestions) return;

    // 1. Create a historical attempt profile
    const timestamp = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const activeSubjects = Array.from(new Set(activeQuizQuestions.map((q) => q.subject))) as SubjectType[];
    const activeChapters = Array.from(new Set(activeQuizQuestions.map((q) => q.chapterId))) as string[];

    const newAttempt: QuizAttempt = {
      id: `attempt_${Date.now()}`,
      date: timestamp,
      totalQuestions: results.totalCount,
      correctAnswers: results.correctCount,
      percentage: results.percentage,
      subjectsParticipated: activeSubjects,
      chaptersParticipated: activeChapters,
      durationSeconds: results.durationSeconds,
      mode: quizMode,
    };

    // Save to attempt history
    const updatedHistory = [newAttempt, ...scoreHistory];
    setScoreHistory(updatedHistory);
    localStorage.setItem('mdcat2026_attempts', JSON.stringify(updatedHistory));

    // 2. Accumulate subject-wise performance directories
    const updatedSubjectPerf = { ...subjectPerf };
    activeQuizQuestions.forEach((q) => {
      const chosenOption = results.answers[q.id];
      const isCorrect = chosenOption === q.correctAnswerIndex;

      updatedSubjectPerf[q.subject] = {
        correct: updatedSubjectPerf[q.subject].correct + (isCorrect ? 1 : 0),
        total: updatedSubjectPerf[q.subject].total + 1,
      };
    });

    setSubjectPerf(updatedSubjectPerf);
    localStorage.setItem('mdcat2026_subject_stats', JSON.stringify(updatedSubjectPerf));

    // 3. Mark chapters as 'In Progress' if completed in test
    const updatedChapterChecklist = { ...chapterStatus };
    activeChapters.forEach((chId) => {
      if (updatedChapterChecklist[chId] !== 'Mastered') {
        updatedChapterChecklist[chId] = 'In Progress';
      }
    });
    setChapterStatus(updatedChapterChecklist);
    localStorage.setItem('mdcat2026_checklist', JSON.stringify(updatedChapterChecklist));

    // Save active results for detailed post-quiz Review Card
    setCompletedQuizResults({
      questions: activeQuizQuestions,
      answers: results.answers,
      correctCount: results.correctCount,
      totalCount: results.totalCount,
      percentage: results.percentage,
      durationSeconds: results.durationSeconds,
      mode: quizMode,
    });

    // Terminate running quiz
    setActiveQuizQuestions(null);
  };

  // Quick reset for analytical diagnostics
  const handleClearLocalHistory = () => {
    if (confirm('Clear full historical exam progress logs and subject accuracy performance statistics? This will not affect checklist states.')) {
      setScoreHistory([]);
      setSubjectPerf(INITIAL_SUBJECT_STATS);
      localStorage.removeItem('mdcat2026_attempts');
      localStorage.removeItem('mdcat2026_subject_stats');
    }
  };

  // Launch a retry for a specific low accuracy subject
  const handleQuickRetrySubject = (sub: SubjectType) => {
    handleStartCustomQuiz({
      selectedChapters: [],
      selectedSubjects: [sub],
      questionCount: 10,
      timeLimitMinutes: 15,
      mode: 'Practice',
    });
  };

  // Load aggregate metrics
  const getAverageScore = () => {
    if (scoreHistory.length === 0) return 0;
    const sum = scoreHistory.reduce((acc, att) => acc + att.percentage, 0);
    return Math.round(sum / scoreHistory.length);
  };

  const userStatsProfile: UserStats = {
    quizzesTaken: scoreHistory.length,
    averagePercentage: getAverageScore(),
    subjectPerformance: subjectPerf,
    chapterChecklist: chapterStatus,
    scoreHistory: scoreHistory,
    bookmarkedQuestionIds: bookmarkedIds,
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-gray-800 flex flex-col font-sans selection:bg-indigo-600/10">
      {/* Visual top border accent */}
      <div className="h-1.5 w-full bg-linear-to-r from-emerald-600 via-indigo-600 to-rose-600" />

      {/* Main App Bar header */}
      <header className="bg-white border-b border-gray-150 py-4 px-6 sticky top-0 z-30 shadow-2xs backdrop-blur-md bg-white/95">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Logo Brand heading */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-emerald-600 to-indigo-600 flex items-center justify-center text-white shadow-md relative overflow-hidden">
              <GraduationCap className="w-6 h-6 z-10" />
              <div className="absolute inset-0 bg-white/10 transform rotate-12 scale-150" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-gray-950 text-base sm:text-lg tracking-tight uppercase leading-none">
                  MDCAT 2026
                </h1>
                <span className="bg-emerald-50 text-[10px] uppercase font-bold text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded-full">
                  PMDC COMPASS
                </span>
              </div>
              <p className="text-[10px] text-gray-400 font-semibold mt-0.5 tracking-wide">
                100% OFFLINE PRE-MED SELF-QUIZ SUITE
              </p>
            </div>
          </div>

          {/* Tab Navigation links (Hidden if a quiz is running!) */}
          {!activeQuizQuestions && (
            <nav className="flex items-center gap-1 bg-gray-100/80 p-1.5 rounded-xl border border-gray-150">
              <button
                id="tab-syllabus"
                type="button"
                onClick={() => {
                  setActiveTab('syllabus');
                  setCompletedQuizResults(null);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'syllabus'
                    ? 'bg-white text-gray-950 shadow-sm font-extrabold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <BookOpen className="w-4 h-4" /> Syllabus
              </button>

              <button
                id="tab-generator"
                type="button"
                onClick={() => {
                  setActiveTab('generator');
                  setCompletedQuizResults(null);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'generator'
                    ? 'bg-white text-gray-950 shadow-sm font-extrabold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Sliders className="w-4 h-4" /> Custom Quiz
              </button>

              <button
                id="tab-bookmarks"
                type="button"
                onClick={() => {
                  setActiveTab('bookmarks');
                  setCompletedQuizResults(null);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'bookmarks'
                    ? 'bg-white text-gray-950 shadow-sm font-extrabold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Bookmark className="w-4 h-4" /> Bookmarks
              </button>

              <button
                id="tab-analytics"
                type="button"
                onClick={() => {
                  setActiveTab('analytics');
                  setCompletedQuizResults(null);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'analytics'
                    ? 'bg-white text-gray-950 shadow-sm font-extrabold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <BarChart className="w-4 h-4" /> Performance
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Main app container body */}
      <main className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto w-full">
        {/* If a quiz session is active */}
        {activeQuizQuestions ? (
          <QuizActive
            questions={activeQuizQuestions}
            mode={quizMode}
            timeLimitMinutes={quizTimerMinutes}
            bookmarkedQuestionIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onCompleteQuiz={handleCompleteActiveQuiz}
            onExitQuiz={() => {
              if (confirm('Discard active test session? Your responses will not be saved.')) {
                setActiveQuizQuestions(null);
              }
            }}
          />
        ) : completedQuizResults ? (
          /* Post-quiz results summary scorecard & analysis review catalog */
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
            {/* 1. Score summary dashboard */}
            <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mx-auto text-xl font-black shadow-xs">
                {completedQuizResults.percentage}%
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-950">Quiz Session Evaluated!</h2>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed max-w-sm mx-auto">
                  Accurately answered <b>{completedQuizResults.correctCount}</b> out of <b>{completedQuizResults.totalCount}</b> questions in{' '}
                  <b>{Math.floor(completedQuizResults.durationSeconds / 60)} minutes {completedQuizResults.durationSeconds % 60} seconds</b>.
                </p>
              </div>

              {/* Status callout */}
              <div className="flex justify-center gap-4 text-xs font-semibold">
                <div className="px-3.5 py-2 bg-emerald-50 text-emerald-850 rounded-xl border border-emerald-100 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {completedQuizResults.correctCount} Correct
                </div>
                <div className="px-3.5 py-2 bg-rose-50 text-rose-850 rounded-xl border border-rose-100 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  {completedQuizResults.totalCount - completedQuizResults.correctCount} Incorrect
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex justify-center gap-3">
                <button
                  id="btn-retry-same-quiz"
                  onClick={() => {
                    // Retry with same list of questions
                    const resetAnswers: Record<string, number> = {};
                    setCompletedQuizResults(null);
                    setActiveQuizQuestions(completedQuizResults.questions);
                    setQuizMode(completedQuizResults.mode);
                    setQuizTimerMinutes(quizTimerMinutes);
                  }}
                  className="px-4.5 py-2.5 border border-indigo-600 text-indigo-600 font-bold text-xs rounded-xl hover:bg-indigo-50/40 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake This Quiz
                </button>

                <button
                  id="btn-generate-another"
                  onClick={() => {
                    setCompletedQuizResults(null);
                    setActiveTab('generator');
                  }}
                  className="px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  Configure New Custom Quiz <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 2. Detailed Verification Insight Sheet */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest pl-1">
                Itemized Verification Sheet
              </h3>

              <div className="grid grid-cols-1 gap-4">
                {completedQuizResults.questions.map((q, idx) => {
                  const userAnswerIdx = completedQuizResults.answers[q.id];
                  const isCorrect = userAnswerIdx === q.correctAnswerIndex;
                  const isUnanswered = userAnswerIdx === undefined;

                  return (
                    <div
                      id={`review-item-${q.id}`}
                      key={q.id}
                      className={`bg-white border rounded-2xl p-5 shadow-2xs space-y-4 relative ${
                        isCorrect
                          ? 'border-emerald-250 hover:border-emerald-350'
                          : isUnanswered
                          ? 'border-gray-200'
                          : 'border-red-250 hover:border-red-350'
                      }`}
                    >
                      {/* Title block */}
                      <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold text-gray-400">
                            #{idx + 1}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-indigo-900 bg-indigo-50 px-2 py-0.5 rounded-sm p-0">
                            {q.subject}
                          </span>
                          <span className="text-[10px] text-gray-400 font-semibold italic truncate max-w-xs">
                            {q.chapterName}
                          </span>
                        </div>

                        {/* Visual Status Tag */}
                        <div className="flex items-center gap-2">
                          <button
                            id={`btn-review-bookmark-${q.id}`}
                            onClick={() => handleToggleBookmark(q.id)}
                            type="button"
                            className={`p-1 border rounded-lg ${
                              bookmarkedIds.includes(q.id)
                                ? 'border-amber-300 bg-amber-50 text-amber-600'
                                : 'border-gray-200 text-gray-400'
                            }`}
                          >
                            <Bookmark className="w-3.5 h-3.5 fill-current" />
                          </button>

                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 uppercase ${
                            isCorrect
                              ? 'bg-emerald-100 text-emerald-800'
                              : isUnanswered
                              ? 'bg-gray-100 text-gray-500'
                              : 'bg-rose-100 text-rose-800'
                          }`}>
                            {isCorrect ? (
                              'Correct'
                            ) : isUnanswered ? (
                              'Unanswered'
                            ) : (
                              'Incorrect'
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Question Text */}
                      <p className="text-sm font-bold text-gray-950 leading-relaxed">
                        {q.question}
                      </p>

                      {/* Options with selection styling */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((option, optIdx) => {
                          const optionChar = String.fromCharCode(65 + optIdx);
                          const isCorrectOption = optIdx === q.correctAnswerIndex;
                          const isSelectedByUser = userAnswerIdx === optIdx;

                          let bdrClass = 'border-gray-150 bg-gray-50/40 text-gray-600';
                          if (isCorrectOption) {
                            bdrClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                          } else if (isSelectedByUser) {
                            bdrClass = 'bg-red-50 border-red-500 text-red-900 font-medium';
                          }

                          return (
                            <div
                              key={optIdx}
                              className={`p-3 border rounded-xl text-xs flex items-center gap-2.5 ${bdrClass}`}
                            >
                              <span className={`w-5.5 h-5.5 rounded-md text-[10px] font-bold font-mono uppercase flex items-center justify-center border ${
                                isCorrectOption
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : isSelectedByUser
                                  ? 'bg-red-600 border-red-600 text-white'
                                  : 'bg-white border-gray-200 text-gray-400'
                              }`}>
                                {optionChar}
                              </span>
                              <span>{option}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Solutions and Explanations details */}
                      <div className="p-4 rounded-xl bg-orange-50/40 border border-orange-100 flex gap-2.5 items-start">
                        <HelpCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5 animate-pulse" />
                        <div className="text-xs space-y-1">
                          <h5 className="font-extrabold text-orange-900 uppercase text-[10px]">
                            Detailed Explanation & Method
                          </h5>
                          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap font-medium">
                            {q.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-center">
                <button
                  id="btn-review-back-to-analytics"
                  onClick={() => {
                    setCompletedQuizResults(null);
                    setActiveTab('analytics');
                  }}
                  className="px-5 py-2.5 border border-gray-200 text-xs text-gray-600 bg-white hover:bg-gray-50 rounded-xl font-bold transition-all inline-flex items-center gap-1.5 shadow-2xs"
                >
                  <ArrowLeft className="w-4 h-4" /> Close Sheet & Check Analytics
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Normal Tab views container */
          <div className="animate-fade-in-up">
            {activeTab === 'syllabus' && (
              <SyllabusView
                chapters={PMDC_CHAPTERS}
                chapterStatus={chapterStatus}
                onUpdateStatus={handleUpdateChapterStatus}
                onQuickQuiz={handleLaunchQuickChapterQuiz}
              />
            )}

            {activeTab === 'generator' && (
              <QuizConfig
                chapters={PMDC_CHAPTERS}
                questions={PMDC_QUESTIONS}
                onStartQuiz={handleStartCustomQuiz}
                quickQuizChapterId={quickQuizChapterId}
              />
            )}

            {activeTab === 'bookmarks' && (
              <BookmarksView
                questions={PMDC_QUESTIONS}
                bookmarkIds={bookmarkedIds}
                onRemoveBookmark={handleRemoveBookmarkDirect}
                onPracticeBookmarks={handlePracticeBookmarksOnly}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsView
                stats={userStatsProfile}
                onClearHistory={handleClearLocalHistory}
                onQuickRetrySubject={handleQuickRetrySubject}
              />
            )}
          </div>
        )}
      </main>

      {/* Styled Footer */}
      <footer className="bg-white border-t border-gray-150 py-6 px-6 mt-12 text-center text-xs text-gray-400 font-semibold uppercase tracking-widest relative">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 text-[10px]">
          <span>© 2026 PMDC SYSTEM PREP COMPANION • ALL RIGHTS PERSISTED</span>
          <span className="text-gray-500 font-bold lowercase tracking-normal">
            built for excellence (complete offline build)
          </span>
        </div>
      </footer>
    </div>
  );
}
