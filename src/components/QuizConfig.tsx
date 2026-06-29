import React, { useState, useEffect } from 'react';
import { Chapter, Question, SubjectType } from '../types';
import { Sliders, CheckSquare, Square, BookOpen, AlertCircle, PlayCircle, HelpCircle, GraduationCap, Compass } from 'lucide-react';

interface QuizConfigProps {
  chapters: Chapter[];
  questions: Question[];
  onStartQuiz: (config: {
    selectedChapters: string[];
    selectedSubjects: SubjectType[];
    questionCount: number;
    timeLimitMinutes: number;
    mode: 'Practice' | 'Exam';
  }) => void;
  quickQuizChapterId?: string | null;
}

const SUBJECT_THEMES: Record<SubjectType, { border: string; accent: string; text: string; lightBg: string }> = {
  Biology: { border: 'border-emerald-200', accent: 'bg-emerald-600', text: 'text-emerald-700', lightBg: 'bg-emerald-50' },
  Chemistry: { border: 'border-amber-200', accent: 'bg-amber-600', text: 'text-amber-700', lightBg: 'bg-amber-50' },
  Physics: { border: 'border-sky-200', accent: 'bg-sky-600', text: 'text-sky-700', lightBg: 'bg-sky-50' },
  English: { border: 'border-indigo-200', accent: 'bg-indigo-600', text: 'text-indigo-700', lightBg: 'bg-indigo-50' },
  'Logical Reasoning': { border: 'border-rose-200', accent: 'bg-rose-600', text: 'text-rose-700', lightBg: 'bg-rose-50' },
};

export default function QuizConfig({
  chapters,
  questions,
  onStartQuiz,
  quickQuizChapterId,
}: QuizConfigProps) {
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectType[]>(['Biology', 'Chemistry', 'Physics']);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(15);
  const [mode, setMode] = useState<'Practice' | 'Exam'>('Practice');

  // Sync chapters when subjects change
  useEffect(() => {
    // Collect all valid chapters for selected subjects
    const validChIds = chapters
      .filter((ch) => selectedSubjects.includes(ch.subject))
      .map((ch) => ch.id);

    // Keep only already selected chapters that are still valid
    setSelectedChapters((prev) => prev.filter((id) => validChIds.includes(id)));
  }, [selectedSubjects, chapters]);

  // Handle quick quiz shortcut
  useEffect(() => {
    if (quickQuizChapterId) {
      const qCh = chapters.find((c) => c.id === quickQuizChapterId);
      if (qCh) {
        setSelectedSubjects([qCh.subject]);
        setSelectedChapters([quickQuizChapterId]);
        setQuestionCount(5);
        setTimeLimitMinutes(8);
        setMode('Practice');
      }
    }
  }, [quickQuizChapterId, chapters]);

  const toggleSubject = (sub: SubjectType) => {
    if (selectedSubjects.includes(sub)) {
      if (selectedSubjects.length > 1) {
        setSelectedSubjects((prev) => prev.filter((s) => s !== sub));
      }
    } else {
      setSelectedSubjects((prev) => [...prev, sub]);
    }
  };

  const toggleChapter = (chId: string) => {
    if (selectedChapters.includes(chId)) {
      setSelectedChapters((prev) => prev.filter((id) => id !== chId));
    } else {
      setSelectedChapters((prev) => [...prev, chId]);
    }
  };

  const selectAllChaptersForSelectedSubjects = () => {
    const subsetIds = chapters
      .filter((ch) => selectedSubjects.includes(ch.subject))
      .map((ch) => ch.id);
    setSelectedChapters(subsetIds);
  };

  const clearAllChapters = () => {
    setSelectedChapters([]);
  };

  // Get matching filtered question count
  const getAvailableQuestionCount = () => {
    let pool = questions;
    if (selectedChapters.length > 0) {
      pool = questions.filter((q) => selectedChapters.includes(q.chapterId));
    } else {
      pool = questions.filter((q) => selectedSubjects.includes(q.subject));
    }
    return pool.length;
  };

  const availableCount = getAvailableQuestionCount();

  const handleLaunch = () => {
    // If no individual chapters are selected, use default of all chapters in selected subjects
    let finalChapters = [...selectedChapters];
    if (finalChapters.length === 0) {
      finalChapters = chapters
        .filter((ch) => selectedSubjects.includes(ch.subject))
        .map((ch) => ch.id);
    }

    onStartQuiz({
      selectedChapters: finalChapters,
      selectedSubjects,
      questionCount: Math.min(questionCount, availableCount),
      timeLimitMinutes,
      mode,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 max-w-4xl mx-auto space-y-8">
      {/* Configuration Header */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-indigo-600" />
          Custom Quiz Generator
        </h2>
        <p className="text-xs text-gray-500 mt-1.5">
          Select subjects and choice-able chapters to instantly compile personalized offline practice tests matching your study agenda.
        </p>
      </div>

      {/* 1. Subject Selector */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
          Step 1: Choose Subjects
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {(['Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'] as SubjectType[]).map((sub) => {
            const isSelected = selectedSubjects.includes(sub);
            const theme = SUBJECT_THEMES[sub];
            return (
              <button
                id={`config-sub-${sub.toLowerCase().replace(' ', '-')}`}
                type="button"
                key={sub}
                onClick={() => toggleSubject(sub)}
                className={`p-3.5 border rounded-xl font-semibold text-xs text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
                  isSelected
                    ? `border-indigo-600 ring-2 ring-indigo-600/10 ${theme.lightBg}`
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`w-2 h-2 rounded-full ${isSelected ? theme.accent : 'bg-gray-300'}`} />
                  {isSelected ? (
                    <CheckSquare className="w-4 h-4 text-indigo-600" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-300" />
                  )}
                </div>
                <span className={isSelected ? 'text-gray-950 font-bold' : 'text-gray-600 font-medium'}>
                  {sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Chapter/Topic Fine selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
            Step 2: Specific Chapters or Topics (Optional)
          </label>
          <div className="flex items-center gap-3">
            <button
              id="select-all-ch"
              type="button"
              onClick={selectAllChaptersForSelectedSubjects}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
            >
              Select All
            </button>
            <span className="text-gray-300 text-sm">|</span>
            <button
              id="clear-all-ch"
              type="button"
              onClick={clearAllChapters}
              className="text-xs font-bold text-gray-400 hover:text-gray-600"
            >
              Clear All
            </button>
          </div>
        </div>

        <div className="border border-gray-100 rounded-xl max-h-56 overflow-y-auto p-4 bg-gray-50/50 space-y-4">
          {selectedSubjects.map((subject) => {
            const subChapters = chapters.filter((ch) => ch.subject === subject);
            if (subChapters.length === 0) return null;

            return (
              <div key={subject} className="space-y-2">
                <h4 className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <span className={`w-1.5 h-3 rounded-xs ${SUBJECT_THEMES[subject].accent}`} />
                  {subject} Chapters
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {subChapters.map((ch) => {
                    const isChecked = selectedChapters.includes(ch.id);
                    const qCount = questions.filter((q) => q.chapterId === ch.id).length;

                    return (
                      <button
                        id={`config-ch-${ch.id}`}
                        type="button"
                        key={ch.id}
                        onClick={() => toggleChapter(ch.id)}
                        className={`text-xs p-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                          isChecked
                            ? 'bg-white border-indigo-500/50 text-indigo-900 font-medium'
                            : 'bg-white border-gray-150 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <span className="truncate pr-2">{ch.name}</span>
                        <span className="flex items-center gap-2 flex-shrink-0 text-[10px]">
                          <span className="bg-gray-100 px-1.5 py-0.5 rounded-sm font-semibold text-gray-500">
                            {qCount} Qs
                          </span>
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-indigo-600" />
                          ) : (
                            <Square className="w-4 h-4 text-gray-300" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-[11px] text-gray-400 italic">
          If no chapters are specified, the generator automatically gathers questions across all topics of specified subjects.
        </p>
      </div>

      {/* 3. Stepper Settings - Count, Timer, and Mode */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {/* Count Selector */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
            Step 3: Question Pool Count
          </label>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
              <span className="text-xs font-semibold text-gray-500">Selected size:</span>
              <span className="text-sm font-bold text-gray-900">{questionCount} questions</span>
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {[5, 10, 15, 25, 45].map((preset) => (
                <button
                  id={`preset-count-${preset}`}
                  type="button"
                  key={preset}
                  disabled={preset > availableCount}
                  onClick={() => setQuestionCount(preset)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold flex-1 text-center transition-colors cursor-pointer ${
                    questionCount === preset
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : preset > availableCount
                      ? 'opacity-30 cursor-not-allowed border-gray-150 text-gray-400'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Time Limit */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
            Step 4: Time Limit
          </label>
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-xl border border-gray-100">
              <span className="text-xs font-semibold text-gray-500">Timer duration:</span>
              <span className="text-sm font-bold text-gray-900">
                {timeLimitMinutes === 0 ? 'Untimed (Infinite)' : `${timeLimitMinutes} minutes`}
              </span>
            </div>
            <input
              id="time-limit-slider"
              type="range"
              min="0"
              max="60"
              step="5"
              className="w-full accent-indigo-600 cursor-pointer h-1.5 rounded-lg bg-gray-200"
              value={timeLimitMinutes}
              onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>0m (Untimed)</span>
              <span>30m</span>
              <span>60m (1 Hour)</span>
            </div>
          </div>
        </div>

        {/* Quiz Mode */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block block">
            Step 5: Study Mode Setup
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              id="mode-practice"
              type="button"
              onClick={() => setMode('Practice')}
              className={`p-3 border rounded-xl text-left transition-all h-20 flex flex-col justify-between cursor-pointer ${
                mode === 'Practice'
                  ? 'border-indigo-600 bg-indigo-50/20 ring-2 ring-indigo-600/10'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-bold text-indigo-700">Practice</span>
                <HelpCircle className="w-4 h-4 text-indigo-500" />
              </div>
              <p className="text-[10px] text-gray-500 leading-none">Instant feedback & notes.</p>
            </button>

            <button
              id="mode-exam"
              type="button"
              onClick={() => setMode('Exam')}
              className={`p-3 border rounded-xl text-left transition-all h-20 flex flex-col justify-between cursor-pointer ${
                mode === 'Exam'
                  ? 'border-indigo-600 bg-indigo-50/20 ring-2 ring-indigo-600/10'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-bold text-indigo-700">Exam</span>
                <Compass className="w-4 h-4 text-indigo-500" />
              </div>
              <p className="text-[10px] text-gray-500 leading-none">Real test limit. No hints.</p>
            </button>
          </div>
        </div>
      </div>

      {/* Start Button & Summary Panel */}
      <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex gap-2.5 items-start">
          <AlertCircle className="w-5 h-5 text-indigo-600 fill-indigo-100 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-gray-600">
            <h5 className="font-bold text-gray-900">Quiz Confirmation Summary</h5>
            <p className="mt-0.5 leading-relaxed">
              Generating <b>{Math.min(questionCount, availableCount)} questions</b> matching{' '}
              {selectedChapters.length > 0
                ? `your ${selectedChapters.length} selected chapters`
                : `${selectedSubjects.join(', ')} subjects`}{' '}
              in <b>{mode === 'Practice' ? 'Practice Mode' : 'Real-time Exam Mode'}</b> with a{' '}
              <b>{timeLimitMinutes === 0 ? 'relaxed unscheduled' : `${timeLimitMinutes}-minute`}</b> countdown.
            </p>
          </div>
        </div>

        <button
          id="btn-start-quiz"
          type="button"
          disabled={availableCount === 0}
          onClick={handleLaunch}
          className={`px-6 py-3 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all focus:outline-none col-span-3 ${
            availableCount === 0
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-xs active:scale-[0.99] cursor-pointer'
          }`}
        >
          <PlayCircle className="w-4 h-4" />
          Start Quiz Session
        </button>
      </div>
    </div>
  );
}
