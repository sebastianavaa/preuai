'use client'
import Link from 'next/link'
import { SUBJECTS, getTotalLessons, getTotalExercises } from '@/lib/subjects'
import { useApp } from '@/lib/context'
import Sidebar from '@/components/Sidebar'

function SubjectsContent() {
  const { getSubjectCompletionPercent } = useApp()

  return (
    <div className="pl-64 min-h-screen">
      <div className="p-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-2">📚 Materias</h1>
          <p className="text-slate-400">Todas las pruebas PAES con contenido alineado al temario oficial DEMRE</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SUBJECTS.map(subject => {
            const totalLessons = getTotalLessons(subject)
            const totalEx = getTotalExercises(subject)
            const pct = getSubjectCompletionPercent(subject.id, totalLessons)

            return (
              <Link key={subject.id} href={`/dashboard/study/${subject.id}`}>
                <div className="card group cursor-pointer h-full" style={{ borderColor: pct > 0 ? subject.borderColor : undefined }}>
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                      style={{ background: subject.bgColor }}>
                      {subject.icon}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white">{subject.name}</h2>
                      <p className="text-xs text-slate-500">{subject.units.length} unidades • {totalLessons} lecciones</p>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{subject.description}</p>

                  {/* Units list */}
                  <div className="space-y-2 mb-5">
                    {subject.units.map(unit => (
                      <div key={unit.id} className="flex items-center gap-2 text-sm text-slate-400">
                        <span style={{ color: subject.color }}>▸</span>
                        <span>{unit.title}</span>
                        <span className="ml-auto text-xs text-slate-600">{unit.lessons.length} lec.</span>
                      </div>
                    ))}
                  </div>

                  {/* Progress */}
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span>{totalEx} ejercicios disponibles</span>
                    <span style={{ color: subject.color }} className="font-bold">{pct}% completado</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${subject.color}, ${subject.color}77)` }} />
                  </div>

                  {/* CTA */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-600">{pct === 0 ? 'No iniciado' : pct === 100 ? '¡Completado! 🎉' : 'En progreso'}</span>
                    <span className="text-sm font-semibold transition-colors group-hover:text-white" style={{ color: subject.color }}>
                      {pct === 0 ? 'Comenzar' : 'Continuar'} →
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function SubjectsPage() {
  return (
    <div className="flex">
      <Sidebar />
      <SubjectsContent />
    </div>
  )
}
