import React, { useState, useEffect } from 'react';
import { Question, SubjectType } from '../types';
import { Calendar, Timer, Bookmark, Flag, ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, Play, HelpCircle } from 'lucide-react';

interface QuizActiveProps {
  questions: Question[];
  mode: 'Practice' | 'Exam';
  timeLimitMinutes: number;
  bookmarkedQuestionIds: string[];
  onToggleBookmark: (qId: string) => void;
  onCompleteQuiz: (results: {
    correctCount: number;
    totalCount: number;
    percentage: number;
    answers: Record<string, number>;
    durationSeconds: number;
  }) => void;
  onExitQuiz: () => void;
}

const SH_COLORS: Record<SubjectType, { accent: string; lightBg: string; text: string }> = {
  Biology: { accent: 'bg-emerald-600', lightBg: 'bg-emerald-50', text: 'text-emerald-700' },
  Chemistry: { accent: 'bg-amber-600', lightBg: 'bg-amber-50', text: 'text-amber-700' },
  Physics: { accent: 'bg-sky-600', lightBg: 'bg-sky-50', text: 'text-sky-700' },
  English: { accent: 'bg-indigo-600', lightBg: 'bg-indigo-50', text: 'text-indigo-700' },
  'Logical Reasoning': { accent: 'bg-rose-600', lightBg: 'bg-rose-50', text: 'text-rose-700' },
};

export default function QuizActive({
  questions,
  mode,
  timeLimitMinutes,
  bookmarkedQuestionIds,
  onToggleBookmark,
  onCompleteQuiz,
  onExitQuiz,
}: QuizActiveProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [revealedIds, setRevealedIds] = useState<string[]>([]); // Primarily for Practice Mode tracking

  // Countdown timer setup
  const initialSeconds = timeLimitMinutes * 60;
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  useEffect(() => {
    if (initialSeconds === 0) return;

    const timer = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= initialSeconds - 1) {
          clearInterval(timer);
          handleSubmit(true); // Auto-submit when time completes!
          return initialSeconds;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  if (!currentQuestion) return null;

  const currentTheme = SH_COLORS[currentQuestion.subject];
  const isBookmarked = bookmarkedQuestionIds.includes(currentQuestion.id);
  const isFlagged = flaggedIds.includes(currentQuestion.id);

  // Time remaining string
  const getTimerString = () => {
    if (initialSeconds === 0) return 'Practice Mode (Untimed)';
    const remaining = Math.max(0, initialSeconds - elapsedSeconds);
    const m = Math.floor(remaining / 60);
    const s = remaining % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optIndex: number) => {
    // If Practice Mode and option is already resolved, don't change
    if (mode === 'Practice' && revealedIds.includes(currentQuestion.id)) {
      return;
    }

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optIndex,
    }));

    if (mode === 'Practice') {
      setRevealedIds((prev) => [...prev, currentQuestion.id]);
    }
  };

  const toggleFlag = () => {
    setFlaggedIds((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const countAnswered = () => {
    return Object.keys(answers).length;
  };

  const handleSubmit = (force: boolean = false) => {
    if (!force && countAnswered() < totalQuestions) {
      setShowConfirmSubmit(true);
      return;
    }

    // Tabulate answers
    let correctCount = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    onCompleteQuiz({
      correctCount,
      totalCount: totalQuestions,
      percentage: Math.round((correctCount / totalQuestions) * 100),
      answers,
      durationSeconds: elapsedSeconds,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 relative pb-16">
      {/* Quiz Session Top Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-150 shadow-xs flex items-center justify-between gap-4 sticky top-1 z-20">
        <button
          id="btn-active-quit"
          onClick={onExitQuiz}
          type="button"
          className="text-xs font-semibold text-gray-500 hover:text-red-650 flex items-center gap-1 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Quit Test
        </button>

        {/* Timer Display */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50/50 border border-indigo-100">
          <Timer className={`w-4 h-4 text-indigo-600 ${initialSeconds > 0 && (initialSeconds - elapsedSeconds < 60) ? 'animate-pulse text-red-600' : ''}`} />
          <span className={`text-xs font-mono font-extrabold ${initialSeconds > 0 && (initialSeconds - elapsedSeconds < 60) ? 'text-red-600' : 'text-gray-900'}`}>
            {getTimerString()}
          </span>
        </div>

        {/* Submission Button */}
        <button
          id="btn-active-submit"
          onClick={() => handleSubmit(false)}
          type="button"
          className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shadow-xs"
        >
          Submit Test
        </button>
      </div>

      {/* Main layout divided into grid for Question list and Detail Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Question Details Box (8 columns) */}
        <div className="md:col-span-8 bg-white border border-gray-200 rounded-2xl shadow-xs overflow-hidden flex flex-col min-h-[480px]">
          {/* Headline Metadata */}
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4 bg-gray-55/10">
            <div className="flex flex-col">
              <span className={`text-[10px] font-bold uppercase tracking-wider ${currentTheme.text}`}>
                {currentQuestion.subject} • Chapter Quiz
              </span>
              <h4 className="text-xs font-semibold text-gray-400 truncate max-w-xs sm:max-w-md">
                {currentQuestion.chapterName}
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md ${
                currentQuestion.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-800' :
                currentQuestion.difficulty === 'Medium' ? 'bg-amber-50 text-amber-800' : 'bg-rose-50 text-rose-800'
              }`}>
                {currentQuestion.difficulty}
              </span>

              {/* Bookmark Toggle */}
              <button
                id={`btn-bookmark-${currentQuestion.id}`}
                onClick={() => onToggleBookmark(currentQuestion.id)}
                type="button"
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'border-amber-300 text-amber-600 bg-amber-50'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-400'
                }`}
                title="Bookmark for future revision"
              >
                <Bookmark className="w-4 h-4 fill-current" />
              </button>

              {/* Flag Toggle */}
              <button
                id={`btn-flag-${currentQuestion.id}`}
                onClick={toggleFlag}
                type="button"
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isFlagged
                    ? 'border-indigo-300 text-indigo-600 bg-indigo-50'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-400'
                }`}
                title="Flag for review"
              >
                <Flag className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>

          {/* Active Question Content */}
          <div className="p-6 flex-1 space-y-6">
            {/* Question Label */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <p className="text-gray-900 font-semibold text-base leading-relaxed">
                {currentQuestion.question}
              </p>
            </div>

            {/* Selector Options list */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => {
                const charLabel = String.fromCharCode(65 + idx); // A, B, C, D
                const isSelected = answers[currentQuestion.id] === idx;
                const isRevealed = revealedIds.includes(currentQuestion.id);
                const isCorrectOption = idx === currentQuestion.correctAnswerIndex;

                let stateClasses = 'border-gray-200 hover:border-gray-300 hover:bg-gray-50/50 text-gray-800';

                if (mode === 'Practice' && isRevealed) {
                  if (isCorrectOption) {
                    stateClasses = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                  } else if (isSelected) {
                    stateClasses = 'border-red-500 bg-red-50 text-red-900';
                  } else {
                    stateClasses = 'border-gray-150 bg-gray-50/20 opacity-60 text-gray-500';
                  }
                } else if (isSelected) {
                  // Exam mode active selected
                  stateClasses = 'border-indigo-600 bg-indigo-50/40 text-indigo-900 font-semibold';
                }

                return (
                  <button
                    id={`opt-${idx}`}
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`p-4 border rounded-xl text-left text-xs transition-all flex items-center gap-3.5 w-full cursor-pointer leading-relaxed ${stateClasses}`}
                  >
                    <span className={`w-6 h-6 rounded-lg uppercase flex items-center justify-center font-bold font-mono text-xs border ${
                      isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-gray-50 border-gray-200 text-gray-500'
                    }`}>
                      {charLabel}
                    </span>
                    <span className="flex-1">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Explanation Area (Practice Mode only after answering) */}
            {mode === 'Practice' && revealedIds.includes(currentQuestion.id) && (
              <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2 mt-4">
                <h5 className="text-xs font-bold text-amber-900 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-current" /> High-Yield MDCAT Explanation
                </h5>
                <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap font-medium">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}
          </div>

          {/* Bottom Card Footer Navigation */}
          <div className="p-4 border-t border-gray-150 flex items-center justify-between bg-gray-50/50">
            <button
              id="btn-active-prev"
              type="button"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className="px-3.5 py-2 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 bg-white hover:bg-gray-50 active:scale-[0.98] transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            <span className="text-xs font-semibold text-gray-500">
              {currentIndex + 1} / {totalQuestions}
            </span>

            <button
              id="btn-active-next"
              type="button"
              disabled={currentIndex === totalQuestions - 1}
              onClick={handleNext}
              className="px-3.5 py-2 border border-gray-250 rounded-lg text-xs font-bold text-gray-600 bg-white hover:bg-gray-50 active:scale-[0.98] transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer flex items-center gap-1"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Question Navigation Grid & Stats (4 columns) */}
        <div className="md:col-span-4 space-y-6">
          {/* Progress Overview Panel */}
          <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Quiz Progress
            </h4>

            {/* Answer Stats */}
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="block text-[10px] font-bold text-gray-400">ANSWERED</span>
                <span className="text-base font-extrabold text-indigo-900">
                  {countAnswered()} / {totalQuestions}
                </span>
              </div>
              <div className="p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                <span className="block text-[10px] font-bold text-gray-400">FLAGGED</span>
                <span className="text-base font-extrabold text-amber-700">
                  {flaggedIds.length} Qs
                </span>
              </div>
            </div>

            {/* Linear Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-400">
                <span>COMPLETION RATE</span>
                <span>{Math.round((countAnswered() / totalQuestions) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-indigo-600 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${(countAnswered() / totalQuestions) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Navigator Numbers Box */}
          <div className="bg-white border border-gray-150 rounded-2xl p-4 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Question Navigator
            </h4>

            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined;
                const isQFlagged = flaggedIds.includes(q.id);

                let badgeClass = 'border-gray-250 text-gray-600 hover:bg-gray-50';

                if (isCurrent) {
                  badgeClass = 'border-indigo-600 bg-indigo-600 text-white ring-2 ring-indigo-600/15 font-extrabold';
                } else if (isQFlagged) {
                  badgeClass = 'border-indigo-300 bg-indigo-50 text-indigo-700';
                } else if (isAnswered) {
                  badgeClass = 'border-emerald-500 bg-emerald-50/50 text-emerald-800';
                }

                return (
                  <button
                    id={`nav-${idx}`}
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-9 h-9 border rounded-lg text-xs font-semibold flex items-center justify-center transition-all cursor-pointer ${badgeClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-gray-100 flex flex-wrap gap-2 text-[10px] text-gray-400 font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-indigo-600" /> Current
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-50 border border-emerald-500" /> Answered
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-indigo-50 border border-indigo-300" /> Flagged
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-white border border-gray-200" /> Unvisited
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation modal before submitting test with unfinished answers */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl border border-gray-150 p-6 max-w-sm w-full space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-base">Unanswered Questions Remaining</h4>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                You have answered <b>{countAnswered()}</b> out of <b>{totalQuestions}</b> questions. Are you sure you choose to submit this test for final grading now?
              </p>
            </div>
            <div className="flex gap-2.5 pt-2">
              <button
                id="btn-confirm-cancel"
                onClick={() => setShowConfirmSubmit(false)}
                type="button"
                className="flex-1 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                No, Go Back
              </button>
              <button
                id="btn-confirm-submit"
                onClick={() => {
                  setShowConfirmSubmit(false);
                  handleSubmit(true);
                }}
                type="button"
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
