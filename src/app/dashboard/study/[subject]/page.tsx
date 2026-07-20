'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getSubject, SubjectId, Lesson, Exercise } from '@/lib/subjects'
import { useApp } from '@/lib/context'
import Sidebar from '@/components/Sidebar'

// ── Exercise component ───────────────────────────────────────────────────
function ExerciseCard({ exercise, onComplete }: { exercise: Exercise; onComplete: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)

  const handleSelect = (idx: number) => {
    if (revealed) return
    setSelected(idx)
  }

  const handleSubmit = () => {
    if (selected === null) return
    setRevealed(true)
    onComplete(selected === exercise.correct)
  }

  const getOptionClass = (idx: number) => {
    if (!revealed) return `option-card ${selected === idx ? 'selected' : ''}`
    if (idx === exercise.correct) return 'option-card correct'
    if (idx === selected && selected !== exercise.correct) return 'option-card wrong'
    return 'option-card'
  }

  return (
    <div className="space-y-4">
      <p className="text-white font-medium leading-relaxed">{exercise.question}</p>

      <div className="space-y-2">
        {exercise.options.map((opt, idx) => (
          <button key={idx} className={getOptionClass(idx)}
            onClick={() => handleSelect(idx)} disabled={revealed}>
            <span className="font-bold text-indigo-400 mr-2">{String.fromCharCode(65 + idx)}.</span>
            {opt}
          </button>
        ))}
      </div>

      {!revealed ? (
        <button className="btn-primary" onClick={handleSubmit} disabled={selected === null}>
          Verificar respuesta
        </button>
      ) : (
        <div className={`rounded-xl p-4 text-sm ${selected === exercise.correct ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'}`}>
          <p className="font-bold mb-1">{selected === exercise.correct ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
          <p className="text-slate-300">{exercise.explanation}</p>
        </div>
      )}
    </div>
  )
}

// ── Lesson view ───────────────────────────────────────────────────────────
function LessonView({ lesson, subjectId, subjectColor, onBack, onComplete }: {
  lesson: Lesson
  subjectId: string
  subjectColor: string
  onBack: () => void
  onComplete: () => void
}) {
  const [phase, setPhase] = useState<'content' | 'exercises' | 'done'>('content')
  const [exIdx, setExIdx] = useState(0)
  const [score, setScore] = useState(0)
  const { markLessonComplete } = useApp()

  const handleExerciseDone = (correct: boolean) => {
    if (correct) setScore(s => s + 1)
    setTimeout(() => {
      if (exIdx + 1 < lesson.exercises.length) {
        setExIdx(i => i + 1)
      } else {
        const finalScore = Math.round(((score + (correct ? 1 : 0)) / lesson.exercises.length) * 100)
        markLessonComplete(subjectId, lesson.id, finalScore)
        setPhase('done')
      }
    }, 1500)
  }

  // Simple markdown-to-HTML renderer (basic)
  const renderContent = (md: string) => {
    return md
      .replace(/^### (.+)$/gm, '<h3 class="text-lg font-bold text-white mt-6 mb-2">$1</h3>')
      .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold text-white mt-8 mb-3">$1</h2>')
      .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/\$\$([\s\S]+?)\$\$/g, '<div class="my-4 p-3 rounded-xl text-center font-mono text-indigo-300 text-sm" style="background:rgba(99,102,241,0.1)">$1</div>')
      .replace(/`(.+?)`/g, '<code class="px-1.5 py-0.5 rounded bg-white/10 text-indigo-300 text-sm font-mono">$1</code>')
      .replace(/\|(.+)\|/g, (m) => {
        const cells = m.split('|').filter(c => c.trim() && c.trim() !== '---')
        if (cells.length === 0) return ''
        return `<div class="flex gap-2 text-sm">${cells.map(c => `<span class="flex-1 px-2 py-1 rounded bg-white/5 text-slate-300">${c.trim()}</span>`).join('')}</div>`
      })
      .replace(/^- (.+)$/gm, '<li class="flex items-start gap-2 text-slate-300 text-sm"><span class="text-indigo-400 mt-0.5">•</span><span>$1</span></li>')
      .replace(/\n\n/g, '<br/><br/>')
  }

  return (
    <div className="max-w-3xl">
      {/* Back button */}
      <button onClick={onBack} className="btn-ghost mb-6 text-sm">← Volver</button>

      <div className="glass rounded-2xl p-8">
        <h1 className="text-2xl font-black text-white mb-2">{lesson.title}</h1>
        <div className="flex items-center gap-3 text-sm text-slate-500 mb-8">
          <span>⏱️ {lesson.duration}</span>
          <span>•</span>
          <span>{lesson.exercises.length} ejercicios</span>
        </div>

        {phase === 'content' && (
          <div>
            <div className="prose-sm text-slate-300 leading-relaxed space-y-2"
              dangerouslySetInnerHTML={{ __html: renderContent(lesson.content) }} />
            <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
              <p className="text-slate-400 text-sm">¿Entendiste el contenido?</p>
              <button className="btn-primary" onClick={() => setPhase('exercises')}>
                Practicar ejercicios →
              </button>
            </div>
          </div>
        )}

        {phase === 'exercises' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-white">Ejercicio {exIdx + 1} de {lesson.exercises.length}</h3>
              <div className="flex gap-1">
                {lesson.exercises.map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i < exIdx ? 'bg-green-400' : i === exIdx ? 'bg-indigo-400' : 'bg-white/10'}`} />
                ))}
              </div>
            </div>
            <ExerciseCard
              key={exIdx}
              exercise={lesson.exercises[exIdx]}
              onComplete={handleExerciseDone}
            />
          </div>
        )}

        {phase === 'done' && (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-black text-white mb-2">¡Lección completada!</h2>
            <p className="text-slate-400 mb-2">
              Respondiste correctamente {score} de {lesson.exercises.length} ejercicios
            </p>
            <div className="text-4xl font-black my-4" style={{ color: subjectColor }}>
              {Math.round((score / lesson.exercises.length) * 100)}%
            </div>
            <div className="flex gap-3 justify-center mt-6">
              <button onClick={onBack} className="btn-secondary">Ver otras lecciones</button>
              <Link href="/dashboard/tutor" className="btn-primary">Preguntarle al tutor IA</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── Subject Study Page ─────────────────────────────────────────────────────
function StudyContent() {
  const params = useParams()
  const subjectId = params.subject as SubjectId
  const subject = getSubject(subjectId)
  const { getLessonProgress } = useApp()
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)

  if (!subject) {
    return (
      <div className="pl-64 p-8 text-center text-slate-400">
        Materia no encontrada. <Link href="/dashboard/subjects" className="text-indigo-400">Volver</Link>
      </div>
    )
  }

  return (
    <div className="pl-64 min-h-screen">
      <div className="p-8">
        {selectedLesson ? (
          <LessonView
            lesson={selectedLesson}
            subjectId={subject.id}
            subjectColor={subject.color}
            onBack={() => setSelectedLesson(null)}
            onComplete={() => setSelectedLesson(null)}
          />
        ) : (
          <div className="max-w-4xl">
            {/* Subject header */}
            <div className="flex items-center gap-4 mb-8">
              <Link href="/dashboard/subjects" className="text-slate-500 hover:text-white transition-colors text-sm">
                ← Materias
              </Link>
            </div>
            <div className="flex items-center gap-5 mb-10">
              <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-5xl"
                style={{ background: subject.bgColor, border: `1px solid ${subject.borderColor}` }}>
                {subject.icon}
              </div>
              <div>
                <h1 className="text-3xl font-black text-white">{subject.name}</h1>
                <p className="text-slate-400 mt-1">{subject.description}</p>
              </div>
            </div>

            {/* Units */}
            <div className="space-y-6">
              {subject.units.map((unit, uIdx) => (
                <div key={unit.id}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{ background: subject.bgColor, color: subject.color }}>
                      {uIdx + 1}
                    </div>
                    <h2 className="text-lg font-bold text-white">{unit.title}</h2>
                    <div className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${subject.borderColor}, transparent)` }} />
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 ml-10">
                    {unit.lessons.map((lesson) => {
                      const prog = getLessonProgress(subject.id, lesson.id)
                      return (
                        <button key={lesson.id}
                          onClick={() => setSelectedLesson(lesson)}
                          className="card text-left group">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 mt-0.5"
                              style={{ background: prog?.completed ? `${subject.bgColor}` : 'rgba(255,255,255,0.05)', color: prog?.completed ? subject.color : '#64748b' }}>
                              {prog?.completed ? '✓' : '▶'}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-white text-sm group-hover:text-indigo-300 transition-colors">
                                {lesson.title}
                              </h3>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-slate-500">⏱️ {lesson.duration}</span>
                                <span className="text-xs text-slate-600">•</span>
                                <span className="text-xs text-slate-500">{lesson.exercises.length} ejercicios</span>
                              </div>
                              {prog?.score !== undefined && (
                                <span className="inline-block mt-1.5 text-xs px-2 py-0.5 rounded-full font-bold"
                                  style={{ background: `${subject.bgColor}`, color: subject.color }}>
                                  {prog.score}% ✓
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function StudyPage() {
  return (
    <div className="flex">
      <Sidebar />
      <StudyContent />
    </div>
  )
}
