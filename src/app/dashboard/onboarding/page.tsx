'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { SUBJECTS, SubjectId } from '@/lib/subjects'
import { useApp, DiagnosticResult, SubjectDiagnostic } from '@/lib/context'
import Sidebar from '@/components/Sidebar'

const GRADE_OPTIONS = ['1° Medio', '2° Medio', '3° Medio', '4° Medio', 'Egresado']

const CAREER_OPTIONS = [
  { id: 'exact', label: 'Ingeniería y Ciencias Exactas', icon: '📐' },
  { id: 'health', label: 'Salud y Ciencias Biológicas', icon: '🩺' },
  { id: 'social', label: 'Humanidades y Ciencias Sociales', icon: '📚' },
  { id: 'art', label: 'Arte y Diseño', icon: '🎨' },
  { id: 'unsure', label: 'Aún no sé', icon: '🤔' },
]

const SELF_RATING_OPTIONS = [
  { value: 1, label: 'Débil', icon: '🔴' },
  { value: 2, label: 'Medio', icon: '🟡' },
  { value: 3, label: 'Fuerte', icon: '🟢' },
]

// Un ejercicio real por materia para el mini-diagnóstico
const DIAGNOSTIC_QUESTIONS = SUBJECTS.map(subject => ({
  subject,
  exercise: subject.units[0].lessons[0].exercises[0],
}))

type Step = 'grade' | 'career' | 'selfassess' | 'quiz' | 'results'

function OnboardingContent() {
  const router = useRouter()
  const { saveDiagnostic } = useApp()

  const [step, setStep] = useState<Step>('grade')
  const [grade, setGrade] = useState<string | null>(null)
  const [careerTrack, setCareerTrack] = useState<string | null>(null)
  const [selfRatings, setSelfRatings] = useState<Record<string, number>>({})
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizSelected, setQuizSelected] = useState<number | null>(null)
  const [quizRevealed, setQuizRevealed] = useState(false)
  const [quizResults, setQuizResults] = useState<Record<string, boolean>>({})

  const skipToDashboard = () => router.push('/dashboard')

  const handleSelfRating = (subjectId: string, value: number) => {
    setSelfRatings(prev => ({ ...prev, [subjectId]: value }))
  }

  const allSelfRated = SUBJECTS.every(s => selfRatings[s.id] !== undefined)

  const currentQuestion = DIAGNOSTIC_QUESTIONS[quizIdx]

  const handleVerifyQuiz = () => {
    if (quizSelected === null) return
    const correct = quizSelected === currentQuestion.exercise.correct
    setQuizResults(prev => ({ ...prev, [currentQuestion.subject.id]: correct }))
    setQuizRevealed(true)
  }

  const handleNextQuiz = () => {
    if (quizIdx + 1 < DIAGNOSTIC_QUESTIONS.length) {
      setQuizIdx(i => i + 1)
      setQuizSelected(null)
      setQuizRevealed(false)
    } else {
      setStep('results')
    }
  }

  // ─── Resultado combinado (autoevaluación + mini-quiz) ───────────────────
  const subjectResults: Record<string, SubjectDiagnostic> = {}
  for (const s of SUBJECTS) {
    const selfRating = selfRatings[s.id] ?? 2
    const quizCorrect = quizResults[s.id] ?? false
    const quizScore = quizCorrect ? 3 : 1
    subjectResults[s.id] = {
      selfRating,
      quizCorrect,
      combinedScore: (selfRating + quizScore) / 2,
    }
  }
  const rankedSubjects = [...SUBJECTS].sort(
    (a, b) => subjectResults[a.id].combinedScore - subjectResults[b.id].combinedScore
  )

  const handleFinish = () => {
    const result: DiagnosticResult = {
      grade: grade || GRADE_OPTIONS[2],
      careerTrack: careerTrack || CAREER_OPTIONS[4].label,
      subjects: subjectResults,
      completedAt: new Date().toISOString(),
    }
    saveDiagnostic(result)
    router.push('/dashboard')
  }

  return (
    <div className="pl-64 min-h-screen">
      <div className="p-8 max-w-2xl mx-auto">

        {/* Progress dots */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2">
            {(['grade', 'career', 'selfassess', 'quiz', 'results'] as Step[]).map(s => (
              <div key={s} className={`w-8 h-1.5 rounded-full transition-colors ${step === s ? 'bg-indigo-400' : 'bg-white/10'}`} />
            ))}
          </div>
          {step !== 'results' && (
            <button onClick={skipToDashboard} className="text-xs text-slate-500 hover:text-white transition-colors">
              Saltar por ahora →
            </button>
          )}
        </div>

        {step === 'grade' && (
          <div className="glass rounded-3xl p-8 animate-fade-in">
            <div className="text-4xl mb-4">🎓</div>
            <h1 className="text-2xl font-black text-white mb-2">¿En qué etapa del colegio estás?</h1>
            <p className="text-slate-400 text-sm mb-6">Esto nos ayuda a calibrar cuánto tiempo tienes antes de la PAES.</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {GRADE_OPTIONS.map(g => (
                <button key={g} onClick={() => setGrade(g)}
                  className={`card text-center ${grade === g ? 'card-active' : ''}`}>
                  <span className="font-semibold text-white">{g}</span>
                </button>
              ))}
            </div>
            <button className="btn-primary" disabled={!grade} onClick={() => setStep('career')}>
              Continuar →
            </button>
          </div>
        )}

        {step === 'career' && (
          <div className="glass rounded-3xl p-8 animate-fade-in">
            <div className="text-4xl mb-4">🎯</div>
            <h1 className="text-2xl font-black text-white mb-2">¿Qué área te interesa estudiar?</h1>
            <p className="text-slate-400 text-sm mb-6">Así priorizamos si necesitas Matemática M2 y qué materias te conviene reforzar primero.</p>
            <div className="space-y-2 mb-6">
              {CAREER_OPTIONS.map(c => (
                <button key={c.id} onClick={() => setCareerTrack(c.label)}
                  className={`card w-full flex items-center gap-3 text-left ${careerTrack === c.label ? 'card-active' : ''}`}>
                  <span className="text-2xl">{c.icon}</span>
                  <span className="font-semibold text-white">{c.label}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary" onClick={() => setStep('grade')}>← Volver</button>
              <button className="btn-primary" disabled={!careerTrack} onClick={() => setStep('selfassess')}>
                Continuar →
              </button>
            </div>
          </div>
        )}

        {step === 'selfassess' && (
          <div className="glass rounded-3xl p-8 animate-fade-in">
            <div className="text-4xl mb-4">🧭</div>
            <h1 className="text-2xl font-black text-white mb-2">¿Cómo te sientes en cada materia?</h1>
            <p className="text-slate-400 text-sm mb-6">Autoevalúate — no hay respuesta incorrecta, es solo tu punto de partida.</p>
            <div className="space-y-4 mb-6">
              {SUBJECTS.map(s => (
                <div key={s.id} className="card">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{s.icon}</span>
                    <span className="font-semibold text-white">{s.name}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {SELF_RATING_OPTIONS.map(opt => (
                      <button key={opt.value}
                        onClick={() => handleSelfRating(s.id, opt.value)}
                        className={`option-card text-center ${selfRatings[s.id] === opt.value ? 'selected' : ''}`}>
                        {opt.icon} {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary" onClick={() => setStep('career')}>← Volver</button>
              <button className="btn-primary" disabled={!allSelfRated} onClick={() => setStep('quiz')}>
                Ir al mini-diagnóstico →
              </button>
            </div>
          </div>
        )}

        {step === 'quiz' && (
          <div className="glass rounded-3xl p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-slate-500">Pregunta {quizIdx + 1} de {DIAGNOSTIC_QUESTIONS.length}</span>
              <span className="text-xs font-bold" style={{ color: currentQuestion.subject.color }}>
                {currentQuestion.subject.icon} {currentQuestion.subject.name}
              </span>
            </div>
            <p className="text-white font-medium leading-relaxed mb-6">{currentQuestion.exercise.question}</p>
            <div className="space-y-2 mb-6">
              {currentQuestion.exercise.options.map((opt, idx) => {
                let cls = 'option-card'
                if (quizRevealed) {
                  if (idx === currentQuestion.exercise.correct) cls += ' correct'
                  else if (idx === quizSelected) cls += ' wrong'
                } else if (quizSelected === idx) {
                  cls += ' selected'
                }
                return (
                  <button key={idx} className={cls}
                    onClick={() => !quizRevealed && setQuizSelected(idx)}
                    disabled={quizRevealed}>
                    <span className="font-bold mr-2 text-indigo-400">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                )
              })}
            </div>
            {!quizRevealed ? (
              <button className="btn-primary" disabled={quizSelected === null} onClick={handleVerifyQuiz}>
                Verificar →
              </button>
            ) : (
              <button className="btn-primary" onClick={handleNextQuiz}>
                {quizIdx + 1 < DIAGNOSTIC_QUESTIONS.length ? 'Siguiente materia →' : 'Ver mi diagnóstico →'}
              </button>
            )}
          </div>
        )}

        {step === 'results' && (
          <div className="glass rounded-3xl p-8 animate-fade-in">
            <div className="text-4xl mb-4">📊</div>
            <h1 className="text-2xl font-black text-white mb-2">Tu diagnóstico está listo</h1>
            <p className="text-slate-400 text-sm mb-6">
              Combinamos tu autoevaluación con el mini-quiz. Te recomendamos partir por las materias de arriba.
            </p>
            <div className="space-y-3 mb-8">
              {rankedSubjects.map((s, i) => {
                const r = subjectResults[s.id]
                const label = r.combinedScore <= 1.5 ? 'Prioridad alta' : r.combinedScore <= 2.5 ? 'Prioridad media' : 'Vas bien'
                const color = r.combinedScore <= 1.5 ? '#ef4444' : r.combinedScore <= 2.5 ? '#f59e0b' : '#10b981'
                return (
                  <div key={s.id} className="card flex items-center gap-4">
                    <span className="text-2xl">{i + 1 <= 2 ? '🔥' : s.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-white">{s.name}</p>
                      <p className="text-xs" style={{ color }}>
                        {label} · {r.quizCorrect ? 'acertaste el ejercicio' : 'fallaste el ejercicio'} de diagnóstico
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
            <button className="btn-primary w-full justify-center" onClick={handleFinish}>
              🚀 Ir a mi dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function OnboardingPage() {
  return (
    <div className="flex">
      <Sidebar />
      <OnboardingContent />
    </div>
  )
}
