import React from 'react';
import { Question, SubjectType } from '../types';
import { Bookmark, Clipboard, PlayCircle, Trash2, HelpCircle } from 'lucide-react';

interface BookmarksViewProps {
  questions: Question[];
  bookmarkIds: string[];
  onRemoveBookmark: (qId: string) => void;
  onPracticeBookmarks: () => void;
}

const FL_COLORS: Record<SubjectType, { text: string; bg: string }> = {
  Biology: { text: 'text-emerald-700', bg: 'bg-emerald-50' },
  Chemistry: { text: 'text-amber-700', bg: 'bg-amber-50' },
  Physics: { text: 'text-sky-700', bg: 'bg-sky-50' },
  English: { text: 'text-indigo-700', bg: 'bg-indigo-50' },
  'Logical Reasoning': { text: 'text-rose-700', bg: 'bg-rose-50' },
};

export default function BookmarksView({
  questions,
  bookmarkIds,
  onRemoveBookmark,
  onPracticeBookmarks,
}: BookmarksViewProps) {
  const bookmarkedQuestions = questions.filter((q) => bookmarkIds.includes(q.id));

  return (
    <div className="space-y-6">
      {/* Header Deck */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-indigo-600 fill-indigo-100" />
            Bookmarked Question Bank ({bookmarkedQuestions.length})
          </h2>
          <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
            These questions have been flagged during practice as high-yield or requiring frequent revision. Study them carefully to consolidate your understanding.
          </p>
        </div>

        {bookmarkedQuestions.length > 0 && (
          <button
            id="btn-practice-bookmarks"
            type="button"
            onClick={onPracticeBookmarks}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 active:scale-[0.99] cursor-pointer shrink-0"
          >
            <PlayCircle className="w-4 h-4" />
            Quiz Checked Bookmarks
          </button>
        )}
      </div>

      {/* Bookmarked Questions List */}
      {bookmarkedQuestions.length === 0 ? (
        <div className="text-center py-16 bg-white border border-gray-150 rounded-2xl shadow-xs">
          <Bookmark className="w-12 h-12 text-gray-300 mx-auto stroke-1" />
          <p className="font-semibold text-gray-800 mt-4">No bookmarked questions yet</p>
          <p className="text-gray-400 text-xs mt-1.5 leading-relaxed max-w-sm mx-auto">
            While solving customized quizzes, tap the bookmark ribbon icon in top right to pin questions and review their explanations here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {bookmarkedQuestions.map((q, qIndex) => {
            const colors = FL_COLORS[q.subject];

            return (
              <div
                id={`bookmark-card-${q.id}`}
                key={q.id}
                className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5 shadow-xs relative transition-all duration-250 animate-fade-in space-y-4"
              >
                {/* Meta details row */}
                <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold text-gray-400 font-mono">
                      #{qIndex + 1}
                    </span>
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${colors.bg} ${colors.text}`}>
                      {q.subject}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold italic">
                      {q.chapterName}
                    </span>
                  </div>

                  <button
                    id={`btn-unbookmark-${q.id}`}
                    onClick={() => onRemoveBookmark(q.id)}
                    type="button"
                    className="p-2 border border-gray-200 text-gray-400 hover:text-red-650 hover:bg-rose-50/50 hover:border-rose-150 rounded-xl transition-all cursor-pointer"
                    title="Remove from bookmarks"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Question Statement */}
                <p className="text-sm font-bold text-gray-950 leading-relaxed">
                  {q.question}
                </p>

                {/* Options Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                  {q.options.map((option, idx) => {
                    const optionChar = String.fromCharCode(65 + idx);
                    const isCorrect = idx === q.correctAnswerIndex;

                    return (
                      <div
                        key={idx}
                        className={`p-3 border rounded-xl text-xs flex items-center gap-2.5 ${
                          isCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                            : 'bg-gray-50/50 border-gray-150 text-gray-600'
                        }`}
                      >
                        <span className={`w-5.5 h-5.5 uppercase rounded-md text-[10px] font-bold flex items-center justify-center font-mono border ${
                          isCorrect ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-gray-200 text-gray-400'
                        }`}>
                          {optionChar}
                        </span>
                        <span>{option}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Study Notes explanations details */}
                <div className="p-4 rounded-xl bg-indigo-50/45 border border-indigo-100 flex gap-2.5 items-start mt-2">
                  <Clipboard className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-indigo-900 leading-relaxed font-semibold space-y-1">
                    <h5 className="font-bold text-indigo-950 uppercase tracking-wider text-[10px] flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" /> Verification Insight
                    </h5>
                    <p className="text-gray-700 whitespace-pre-wrap font-medium">
                      {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
