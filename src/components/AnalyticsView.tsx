import React from 'react';
import { QuizAttempt, SubjectType, UserStats } from '../types';
import { BarChart, History, Award, CheckCircle2, XCircle, AlertTriangle, RefreshCw, Calendar, Sparkles } from 'lucide-react';

interface AnalyticsViewProps {
  stats: UserStats;
  onClearHistory: () => void;
  onQuickRetrySubject: (subject: SubjectType) => void;
}

const SUBJ_DECORATIONS: Record<SubjectType, { color: string; border: string; bg: string }> = {
  Biology: { color: '#10b981', border: 'border-emerald-200', bg: 'bg-emerald-50 text-emerald-800' },
  Chemistry: { color: '#f59e0b', border: 'border-amber-200', bg: 'bg-amber-50 text-amber-800' },
  Physics: { color: '#0ea5e9', border: 'border-sky-200', bg: 'bg-sky-50 text-sky-800' },
  English: { color: '#6366f1', border: 'border-indigo-200', bg: 'bg-indigo-50 text-indigo-800' },
  'Logical Reasoning': { color: '#f43f5e', border: 'border-rose-200', bg: 'bg-rose-50 text-rose-800' },
};

export default function AnalyticsView({
  stats,
  onClearHistory,
  onQuickRetrySubject,
}: AnalyticsViewProps) {
  const { scoreHistory, subjectPerformance, quizzesTaken, averagePercentage } = stats;

  const totalQuestionsChecked = Object.values(subjectPerformance).reduce((a, b) => a + b.total, 0);
  const totalCorrectAnswered = Object.values(subjectPerformance).reduce((a, b) => a + b.correct, 0);

  // Formats duration in mm:ss
  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remaining = sec % 60;
    return `${mins}m ${remaining}s`;
  };

  // Generate weak subject checklist
  const getSubjectAccuracy = (sub: SubjectType) => {
    const perf = subjectPerformance[sub];
    if (perf.total === 0) return { pct: 0, str: 'No Data' };
    const pct = Math.round((perf.correct / perf.total) * 100);
    let str = 'Excellent';
    if (pct < 50) str = 'Needs Immediate Attention';
    else if (pct < 70) str = 'Review Recommended';
    return { pct, str };
  };

  return (
    <div className="space-y-6">
      {/* Overview stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Quizzes */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              TESTS ATTEMPTED
            </span>
            <span className="text-xl font-extrabold text-gray-900">{quizzesTaken} sessions</span>
          </div>
        </div>

        {/* Average Percentage */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              AVG ACCURACY RATE
            </span>
            <span className="text-xl font-extrabold text-emerald-600">{averagePercentage}%</span>
          </div>
        </div>

        {/* Total Questions solved */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-sky-50 rounded-xl text-sky-600">
            <BarChart className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              SOLVED BULK
            </span>
            <span className="text-xl font-extrabold text-gray-900">
              {totalQuestionsChecked} Qs
            </span>
          </div>
        </div>

        {/* Total correct solved */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              TOTAL CORRECT
            </span>
            <span className="text-xl font-extrabold text-amber-700">
              {totalCorrectAnswered} answers
            </span>
          </div>
        </div>
      </div>

      {/* SVG Accuracy Bar graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Subject wise accuracy breakdown (8 columns) */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 lg:col-span-8 space-y-5 shadow-xs">
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Subject Wise Accuracy Profiles
            </h3>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Comprehensive performance diagnostic categorized under PMDC key syllabi.
            </p>
          </div>

          <div className="space-y-4">
            {(['Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'] as SubjectType[]).map((sub) => {
              const perf = subjectPerformance[sub];
              const { pct, str } = getSubjectAccuracy(sub);
              const hasData = perf.total > 0;
              const deco = SUBJ_DECORATIONS[sub];

              return (
                <div key={sub} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-gray-700">{sub}</span>
                    <span className="text-gray-500 font-medium">
                      {hasData ? (
                        <>
                          <span className="font-bold text-gray-900">{pct}%精度</span> (
                          {perf.correct}/{perf.total} correct)
                        </>
                      ) : (
                        'No questions practiced yet'
                      )}
                    </span>
                  </div>

                  {/* Horizontal Bar Visualizer */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="h-2.5 rounded-full transition-all duration-300"
                        style={{
                          width: `${hasData ? pct : 0}%`,
                          backgroundColor: deco.color,
                        }}
                      />
                    </div>
                    {hasData && (
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase shrink-0 ${
                          pct >= 70
                            ? 'bg-emerald-50 text-emerald-700'
                            : pct >= 50
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-rose-50 text-rose-700 font-extrabold shadow-2xs'
                        }`}
                      >
                        {pct >= 70 ? 'Ready' : pct >= 50 ? 'Medium' : 'Weak Area'}
                      </span>
                    )}

                    {!hasData && (
                      <button
                        id={`btn-init-quiz-${sub.toLowerCase().replace(' ', '-')}`}
                        onClick={() => onQuickRetrySubject(sub)}
                        className="text-[9px] font-bold text-indigo-600 hover:underline hover:text-indigo-850 py-0.5"
                      >
                        Launch Practice ➜
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weak topic recommendations (4 columns) */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 lg:col-span-4 space-y-4 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 fill-amber-50" />
              Pre-Med Diagnosis
            </h3>

            <div className="space-y-3">
              {(['Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'] as SubjectType[])
                .filter((sub) => {
                  const hasData = subjectPerformance[sub].total > 0;
                  const { pct } = getSubjectAccuracy(sub);
                  return hasData && pct < 70;
                })
                .map((sub) => {
                  const { pct } = getSubjectAccuracy(sub);
                  return (
                    <div
                      key={sub}
                      className="p-3 rounded-xl border border-rose-100/60 bg-rose-50/20 text-xs text-rose-900 space-y-1.5"
                    >
                      <h4 className="font-bold flex items-center justify-between gap-2">
                        <span>⚠️ focus on {sub}</span>
                        <span className="bg-rose-100 px-1.5 py-0.5 rounded-sm p-0 font-bold text-[9px]">
                          {pct}% accuracy
                        </span>
                      </h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                        Your performance is currently below the recommended 75% competitive MDCAT ceiling. Revise core formulas and build customized chapter micro-quizzes immediately.
                      </p>
                      <button
                        id={`btn-retry-sub-${sub.toLowerCase().replace(' ', '-')}`}
                        onClick={() => onQuickRetrySubject(sub)}
                        className="text-[10px] font-bold text-indigo-600 hover:underline block pt-1 cursor-pointer"
                      >
                        Practice {sub} Now ➜
                      </button>
                    </div>
                  );
                })}

              {(['Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'] as SubjectType[]).every(
                (s) => subjectPerformance[s].total === 0 || getSubjectAccuracy(s).pct >= 70
              ) && (
                <div className="text-center py-6 text-xs text-gray-400 space-y-2">
                  <span className="text-xl">🌟</span>
                  <p className="font-bold text-gray-800">Excellent Standing!</p>
                  <p className="text-[11px] leading-relaxed">
                    Either you haven\'t solved test sessions yet, or your score directories are maintaining optimal stability averages. Ensure continued mastery by tackling new full simulated exams.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="text-[10px] text-gray-400 leading-relaxed pt-4 border-t border-gray-100 self-end w-full">
            To gain top merit positions in PK medical colleges, target 170+ marks which corresponds to &gt;85% correct answers in practice.
          </div>
        </div>
      </div>

      {/* Historical Attempts Records */}
      <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
            <History className="w-5 h-5 text-gray-500" />
            Quiz Action Logs
          </h3>
          {scoreHistory.length > 0 && (
            <button
              id="btn-clear-history"
              onClick={onClearHistory}
              className="text-xs text-red-650 hover:text-red-800 font-bold flex items-center gap-1 transition-colors cursor-pointer border border-gray-200 px-2.5 py-1.5 rounded-lg bg-gray-50/40 hover:bg-gray-100/50"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Attempt Logs
            </button>
          )}
        </div>

        {scoreHistory.length === 0 ? (
          <div className="text-center py-12 text-xs text-gray-400 bg-gray-50/50 border border-dashed rounded-xl">
            <History className="w-10 h-10 text-gray-300 mx-auto stroke-1" />
            <p className="font-medium text-gray-800 mt-2">No attempts recorded yet</p>
            <p className="text-[11px] mt-0.5 text-gray-400">Generate and submit your custom quiz session to see logs here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-150 text-gray-400 font-bold">
                  <th className="py-2.5">Date & Time</th>
                  <th>Questions Slotted</th>
                  <th>Success Score</th>
                  <th>Accuracy %</th>
                  <th>Duration</th>
                  <th>Mode Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {scoreHistory.map((att) => {
                  const isHealthy = att.percentage >= 70;

                  return (
                    <tr key={att.id} className="hover:bg-gray-50/35 transition-colors">
                      <td className="py-3 font-semibold flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {att.date}
                      </td>
                      <td className="font-medium text-gray-600">
                        {att.totalQuestions} Qs
                      </td>
                      <td className="font-semibold text-gray-800">
                        {att.correctAnswers} / {att.totalQuestions}
                      </td>
                      <td>
                        <span
                          className={`font-extrabold ${
                            isHealthy ? 'text-emerald-600' : 'text-amber-600'
                          }`}
                        >
                          {att.percentage}%
                        </span>
                      </td>
                      <td className="font-mono text-gray-500">
                        {formatDuration(att.durationSeconds)}
                      </td>
                      <td>
                        <span
                          className={`px-2 py-0.5 text-[10px] rounded-lg font-bold ${
                            att.mode === 'Practice'
                              ? 'bg-amber-100/50 text-amber-850'
                              : 'bg-indigo-100/50 text-indigo-850'
                          }`}
                        >
                          {att.mode}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
