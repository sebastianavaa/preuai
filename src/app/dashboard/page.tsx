'use client'
import Link from 'next/link'
import { useApp } from '@/lib/context'
import { SUBJECTS, getTotalLessons } from '@/lib/subjects'
import Sidebar from '@/components/Sidebar'

function DashboardContent() {
  const { user, streak, totalXP, diagnostic, getSubjectCompletionPercent } = useApp()

  const paesDate = new Date('2026-11-15')
  const today = new Date()
  const daysLeft = Math.ceil((paesDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  const priorizedSubjects = diagnostic
    ? [...SUBJECTS].sort((a, b) => {
        const scoreA = diagnostic.subjects[a.id]?.combinedScore ?? 2
        const scoreB = diagnostic.subjects[b.id]?.combinedScore ?? 2
        return scoreA - scoreB
      })
    : SUBJECTS

  const recentActivity = [
    { subject: 'Matemática M1', lesson: 'Ecuaciones de primer grado', time: 'Hace 2 horas', score: 85 },
    { subject: 'Biología', lesson: 'La célula: estructura y función', time: 'Ayer', score: 92 },
    { subject: 'Competencia Lectora', lesson: 'Tipos de texto', time: 'Hace 2 días', score: 78 },
  ]

  return (
    <div className="pl-64 min-h-screen">
      <div className="p-8 max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">
            ¡Hola, {user?.name?.split(' ')[0] || 'Estudiante'}! 👋
          </h1>
          <p className="text-slate-400">Sigamos estudiando. La PAES está a <strong className="text-indigo-400">{daysLeft} días</strong>.</p>
        </div>

        {/* Diagnóstico inicial pendiente */}
        {!diagnostic && (
          <Link href="/dashboard/onboarding"
            className="mb-8 rounded-2xl p-5 flex items-center gap-4 flex-wrap group cursor-pointer"
            style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)' }}>
            <span className="text-3xl">🧭</span>
            <div className="flex-1">
              <p className="font-bold text-white">Completa tu diagnóstico inicial</p>
              <p className="text-sm text-slate-400">2 minutos — te decimos exactamente qué materias reforzar antes de la PAES.</p>
            </div>
            <span className="text-indigo-300 group-hover:text-white transition-colors font-semibold">Empezar →</span>
          </Link>
        )}

        {/* Top stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: '🔥', label: 'Racha', value: `${streak} días`, color: '#f59e0b' },
            { icon: '⚡', label: 'XP Total', value: `${totalXP} XP`, color: '#6366f1' },
            { icon: '📅', label: 'Para la PAES', value: `${daysLeft} días`, color: '#22d3ee' },
            { icon: '✅', label: 'Lecciones', value: '3 hoy', color: '#10b981' },
          ].map(stat => (
            <div key={stat.label} className="card text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-black" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Continúa estudiando */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">
            🎯 {diagnostic ? 'Prioridad según tu diagnóstico' : 'Continúa estudiando'}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {priorizedSubjects.slice(0, 2).map(subject => {
              const totalLessons = getTotalLessons(subject)
              const pct = getSubjectCompletionPercent(subject.id, totalLessons)
              return (
                <Link key={subject.id} href={`/dashboard/study/${subject.id}`}
                  className="card flex items-center gap-4 group cursor-pointer">
                  <div className="text-4xl">{subject.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-white">{subject.name}</h3>
                      <span className="text-sm font-bold" style={{ color: subject.color }}>{pct}%</span>
                    </div>
                    <div className="progress-bar mb-2">
                      <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${subject.color}, ${subject.color}88)` }} />
                    </div>
                    <p className="text-xs text-slate-500">{totalLessons} lecciones · {subject.units.length} unidades</p>
                  </div>
                  <span className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all">→</span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Main grid: Subjects + Activity */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* All subjects */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-white mb-4">📚 Todas las materias</h2>
            <div className="space-y-3">
              {SUBJECTS.map(subject => {
                const totalLessons = getTotalLessons(subject)
                const pct = getSubjectCompletionPercent(subject.id, totalLessons)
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
                    </div>
                    <span className="text-slate-600 group-hover:text-white transition-colors">→</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">

            {/* Tutor IA CTA */}
            <div className="rounded-2xl p-6 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(167,139,250,0.2))', border: '1px solid rgba(99,102,241,0.3)' }}>
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="font-bold text-white mb-1">Tutor IA disponible</h3>
              <p className="text-slate-400 text-sm mb-4">¿Tienes dudas? Pregúntale a tu tutor de IA en cualquier momento.</p>
              <Link href="/dashboard/tutor" className="btn-primary text-sm py-2.5 inline-flex">
                Abrir tutor →
              </Link>
            </div>

            {/* Recent activity */}
            <div>
              <h2 className="text-lg font-bold text-white mb-3">🕐 Actividad reciente</h2>
              <div className="space-y-3">
                {recentActivity.map((act, i) => (
                  <div key={i} className="card p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">{act.lesson}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{act.subject}</p>
                      </div>
                      <span className="text-xs font-bold px-2 py-1 rounded-lg"
                        style={{ background: act.score >= 80 ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)', color: act.score >= 80 ? '#34d399' : '#fbbf24' }}>
                        {act.score}%
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-2">{act.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick simulacro */}
            <div className="card text-center">
              <div className="text-3xl mb-2">📝</div>
              <h3 className="font-bold text-white mb-1">Simulacro rápido</h3>
              <p className="text-slate-500 text-sm mb-4">10 preguntas · ~15 minutos</p>
              <Link href="/dashboard/simulacro" className="btn-secondary text-sm py-2.5 w-full justify-center inline-flex">
                Iniciar simulacro
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="flex">
      <Sidebar />
      <DashboardContent />
    </div>
  )
}
