import React, { useState } from 'react';
import { Chapter, SubjectType } from '../types';
import { BookOpen, Search, GraduationCap, CheckCircle2, Circle, HelpCircle, ChevronDown, ChevronUp, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SyllabusViewProps {
  chapters: Chapter[];
  chapterStatus: Record<string, 'Unread' | 'In Progress' | 'Mastered'>;
  onUpdateStatus: (chapterId: string, status: 'Unread' | 'In Progress' | 'Mastered') => void;
  onQuickQuiz: (chapterId: string) => void;
}

const SUBJECT_COLORS: Record<SubjectType, { bg: string; text: string; border: string; accent: string }> = {
  Biology: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    text: 'text-emerald-700 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-800/40',
    accent: 'bg-emerald-600',
  },
  Chemistry: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    text: 'text-amber-700 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-800/40',
    accent: 'bg-amber-600',
  },
  Physics: {
    bg: 'bg-sky-50 dark:bg-sky-950/20',
    text: 'text-sky-700 dark:text-sky-400',
    border: 'border-sky-200 dark:border-sky-800/40',
    accent: 'bg-sky-600',
  },
  English: {
    bg: 'bg-indigo-50 dark:bg-indigo-950/20',
    text: 'text-indigo-700 dark:text-indigo-400',
    border: 'border-indigo-200 dark:border-indigo-800/40',
    accent: 'bg-indigo-600',
  },
  'Logical Reasoning': {
    bg: 'bg-rose-50 dark:bg-rose-950/20',
    text: 'text-rose-700 dark:text-rose-400',
    border: 'border-rose-200 dark:border-rose-800/40',
    accent: 'bg-rose-600',
  },
};

export default function SyllabusView({
  chapters,
  chapterStatus,
  onUpdateStatus,
  onQuickQuiz,
}: SyllabusViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectType | 'All'>('All');
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(null);

  const filteredChapters = chapters.filter((ch) => {
    const matchesSearch =
      ch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ch.keyTopics.some((topic) => topic.toLowerCase().includes(searchTerm.toLowerCase())) ||
      ch.cheatSheetSummary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || ch.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const getStatusIcon = (status: 'Unread' | 'In Progress' | 'Mastered') => {
    switch (status) {
      case 'Mastered':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'In Progress':
        return <Circle className="w-5 h-5 text-amber-500 fill-amber-500/20" />;
      default:
        return <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600" />;
    }
  };

  const getStatusBadgeClass = (status: 'Unread' | 'In Progress' | 'Mastered') => {
    switch (status) {
      case 'Mastered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'In Progress':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header section with Stats bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-indigo-600" />
            PMDC MDCAT 2026 Syllabus Desk
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Track your chapter preparation progress and access key summaries & formulas offline.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="px-4 py-2 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <b>{chapters.filter((c) => chapterStatus[c.id] === 'Mastered').length}</b> Mastered
          </div>
          <div className="px-4 py-2 bg-amber-50 text-amber-800 rounded-xl border border-amber-100 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <b>{chapters.filter((c) => chapterStatus[c.id] === 'In Progress').length}</b> Practicing
          </div>
          <div className="px-4 py-2 bg-gray-50 text-gray-800 rounded-xl border border-gray-200 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-400"></span>
            <b>{chapters.filter((c) => !chapterStatus[c.id] || chapterStatus[c.id] === 'Unread').length}</b> Remaining
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Search */}
        <div className="relative md:col-span-5">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            id="syllabus-search"
            type="text"
            placeholder="Search chapters, formulas, or concepts..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-900"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="md:col-span-7 flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {(['All', 'Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'] as const).map(
            (sub) => (
              <button
                id={`filter-${sub.toLowerCase().replace(' ', '-')}`}
                key={sub}
                onClick={() => setSelectedSubject(sub)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border whitespace-nowrap transition-all cursor-pointer ${
                  selectedSubject === sub
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {sub}
              </button>
            )
          )}
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredChapters.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-xs">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
            <p className="text-gray-500 mt-3 font-medium">No chapters matched your search</p>
            <p className="text-gray-400 text-xs mt-1">Try resetting the filter chips or search query.</p>
          </div>
        ) : (
          filteredChapters.map((ch) => {
            const colors = SUBJECT_COLORS[ch.subject];
            const currentStatus = chapterStatus[ch.id] || 'Unread';
            const isExpanded = expandedChapterId === ch.id;

            return (
              <div
                id={`chapter-card-${ch.id}`}
                key={ch.id}
                className={`bg-white rounded-2xl border transition-all duration-200 ${
                  isExpanded
                    ? 'ring-1 ring-indigo-500/20 shadow-md border-indigo-100'
                    : 'border-gray-200 hover:border-gray-300 shadow-xs'
                }`}
              >
                {/* Header Row */}
                <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className={`mt-0.5 p-1 rounded-lg ${colors.bg}`}>
                      <BookOpen className={`w-5 h-5 ${colors.text}`} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                          {ch.subject}
                        </span>
                        <span className="text-[10px] text-gray-400 font-semibold flex items-center gap-1">
                          Weightage: <b>{ch.weightage}</b>
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mt-1.5 text-base hover:text-indigo-600 transition-colors">
                        {ch.name}
                      </h3>
                    </div>
                  </div>

                  {/* Status Toggle & Quiz Launch */}
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Status Dropdown */}
                    <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-2.5 py-1.5 bg-gray-50 hover:bg-gray-100/70 transition-colors">
                      {getStatusIcon(currentStatus)}
                      <select
                        id={`status-select-${ch.id}`}
                        name={`status-select-${ch.id}`}
                        value={currentStatus}
                        onChange={(e) => onUpdateStatus(ch.id, e.target.value as any)}
                        className="text-xs font-medium text-gray-700 bg-transparent border-none outline-none cursor-pointer p-0"
                      >
                        <option value="Unread">Unread</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Mastered">Mastered</option>
                      </select>
                    </div>

                    {/* Quick Quiz */}
                    <button
                      id={`quick-quiz-${ch.id}`}
                      onClick={() => onQuickQuiz(ch.id)}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                      title="Generate a 5-question quick quiz on this chapter"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Quick Quiz
                    </button>
                  </div>
                </div>

                {/* Subinfo Line */}
                <div className="px-5 pb-5 border-t border-gray-100 pt-4 flex flex-col md:flex-row gap-4 justify-between bg-gray-50/40 rounded-b-2xl">
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Core Syllabus Units</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {ch.keyTopics.map((topic, i) => (
                        <span
                          key={i}
                          className="bg-white px-2.5 py-1 rounded-lg text-xs text-gray-600 border border-gray-200/60 font-medium"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-end">
                    <button
                      id={`expand-toggle-${ch.id}`}
                      onClick={() => setExpandedChapterId(isExpanded ? null : ch.id)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 py-1 transition-colors cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Hide Cheat Notes <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Read Cheat Notes & Formulas <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Cheat Sheet */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden bg-indigo-50/30 border-t border-gray-100 rounded-b-2xl"
                    >
                      <div className="p-5 space-y-4">
                        {ch.formulas && ch.formulas.length > 0 && (
                          <div className="bg-white p-4 rounded-xl border border-indigo-100/60 shadow-xs">
                            <h5 className="text-xs font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                              <HelpCircle className="w-4 h-4" /> Key Equations & Rules
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {ch.formulas.map((frm, fIdx) => (
                                <div
                                  key={fIdx}
                                  className="p-2.5 bg-gray-50/80 rounded-lg text-xs font-mono text-indigo-900 border border-indigo-50 flex items-center"
                                >
                                  {frm}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="bg-white p-4 rounded-xl border border-gray-200/60 shadow-xs">
                          <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                            <BookOpen className="w-4 h-4 text-gray-500" /> High-Yield Study Bullet Points
                          </h5>
                          <div className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed font-medium">
                            {ch.cheatSheetSummary}
                          </div>
                        </div>

                        <div className="text-[11px] text-gray-400 italic text-center">
                          Aigned with PMDC syllabus guidelines for MDCAT 2026. Keep revising to cement retention!
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
