'use client'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { SUBJECTS, getSubject, getTotalLessons, SubjectId } from '@/lib/subjects'
import Sidebar from '@/components/Sidebar'

function ProgressContent() {
  const { progress, streak, totalXP, getSubjectCompletionPercent } = useApp()

  const completedEntries = Object.entries(progress).flatMap(([subjectId, lessons]) =>
    Object.entries(lessons).map(([lessonId, lp]) => ({ subjectId, lessonId, ...lp }))
  )

  const lessonsCompleted = completedEntries.length
  const scores = completedEntries.filter(e => e.score !== undefined).map(e => e.score as number)
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0

  const recent = [...completedEntries]
    .filter(e => e.completedAt)
    .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime())
    .slice(0, 8)
    .map(e => {
      const subject = getSubject(e.subjectId as SubjectId)
      const lesson = subject?.units.flatMap(u => u.lessons).find(l => l.id === e.lessonId)
      return { ...e, subjectName: subject?.name ?? e.subjectId, subjectColor: subject?.color ?? '#818cf8', lessonTitle: lesson?.title ?? e.lessonId }
    })

  return (
    <div className="pl-64 min-h-screen">
      <div className="p-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-2">📊 Mi Progreso</h1>
          <p className="text-slate-400">Tu avance general en la preparación PAES</p>
        </div>

        {/* Top stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '🔥', label: 'Racha', value: `${streak} días`, color: '#f59e0b' },
            { icon: '⚡', label: 'XP Total', value: `${totalXP} XP`, color: '#6366f1' },
            { icon: '✅', label: 'Lecciones completadas', value: `${lessonsCompleted}`, color: '#10b981' },
            { icon: '🎯', label: 'Puntaje promedio', value: scores.length > 0 ? `${avgScore}%` : '—', color: '#22d3ee' },
          ].map(stat => (
            <div key={stat.label} className="card text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-black" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Per-subject progress */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-white mb-4">📚 Avance por materia</h2>
            <div className="space-y-3">
              {SUBJECTS.map(subject => {
                const totalLessons = getTotalLessons(subject)
                const pct = getSubjectCompletionPercent(subject.id, totalLessons)
                const done = Object.values(progress[subject.id] || {}).filter(l => l.completed).length
                return (
                  <Link key={subject.id} href={`/dashboard/study/${subject.id}`}
                    className="card flex items-center gap-4 group cursor-pointer">
                    <div className="text-3xl">{subject.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-white">{subject.name}</span>
                        <span className="text-sm" style={{ color: subject.color }}>{pct}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${subject.color}, ${subject.color}77)` }} />
                      </div>
                      <p className="text-xs text-slate-500 mt-2">{done} de {totalLessons} lecciones</p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Recent activity */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">🕐 Historial reciente</h2>
            {recent.length === 0 ? (
              <div className="card text-center text-slate-500 text-sm">
                Aún no has completado lecciones. <Link href="/dashboard/subjects" className="text-indigo-400">Empieza a estudiar →</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recent.map((act, i) => (
                  <div key={i} className="card p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">{act.lessonTitle}</p>
                        <p className="text-xs mt-0.5" style={{ color: act.subjectColor }}>{act.subjectName}</p>
                      </div>
                      {act.score !== undefined && (
                        <span className="text-xs font-bold px-2 py-1 rounded-lg"
                          style={{ background: act.score >= 80 ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)', color: act.score >= 80 ? '#34d399' : '#fbbf24' }}>
                          {act.score}%
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-2">
                      {new Date(act.completedAt!).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProgressPage() {
  return (
    <div className="flex">
      <Sidebar />
      <ProgressContent />
    </div>
  )
}
