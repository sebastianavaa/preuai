'use client'
import { useState, useEffect } from 'react'
import { SUBJECTS } from '@/lib/subjects'
import Sidebar from '@/components/Sidebar'

interface QuizQuestion {
  question: string
  options: string[]
  correct: number
  explanation: string
  subject: string
  subjectColor: string
}

function buildQuiz(count: number): QuizQuestion[] {
  const questions: QuizQuestion[] = []
  for (const subject of SUBJECTS) {
    for (const unit of subject.units) {
      for (const lesson of unit.lessons) {
        for (const ex of lesson.exercises) {
          questions.push({
            question: ex.question,
            options: ex.options,
            correct: ex.correct,
            explanation: ex.explanation,
            subject: subject.name,
            subjectColor: subject.color,
          })
        }
      }
    }
  }
  // Shuffle and take count
  return questions.sort(() => Math.random() - 0.5).slice(0, count)
}

type Phase = 'setup' | 'quiz' | 'results'

function SimulacroContent() {
  const [phase, setPhase] = useState<Phase>('setup')
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [timeLeft, setTimeLeft] = useState(0)
  const [quizCount, setQuizCount] = useState(10)
  const [revealed, setRevealed] = useState(false)

  // Timer
  useEffect(() => {
    if (phase !== 'quiz' || timeLeft <= 0) return
    const t = setInterval(() => {
      setTimeLeft(s => {
        if (s <= 1) { setPhase('results'); return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [phase, timeLeft])

  const startQuiz = () => {
    const qs = buildQuiz(quizCount)
    setQuestions(qs)
    setAnswers(new Array(qs.length).fill(null))
    setCurrent(0)
    setSelected(null)
    setRevealed(false)
    setTimeLeft(quizCount * 90) // 90 sec per question
    setPhase('quiz')
  }

  const handleAnswer = () => {
    if (selected === null) return
    const newAnswers = [...answers]
    newAnswers[current] = selected
    setAnswers(newAnswers)
    setRevealed(true)
  }

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setPhase('results')
    } else {
      setCurrent(i => i + 1)
      setSelected(null)
      setRevealed(false)
    }
  }

  const correct = answers.filter((a, i) => a === questions[i]?.correct).length
  const score = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0
  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60

  const getScoreColor = (s: number) => s >= 80 ? '#10b981' : s >= 60 ? '#f59e0b' : '#ef4444'
  const getScoreLabel = (s: number) => s >= 80 ? '¡Excelente! 🎉' : s >= 60 ? 'Buen trabajo 👍' : 'Sigue practicando 💪'

  return (
    <div className="pl-64 min-h-screen">
      <div className="p-8 max-w-3xl">

        {phase === 'setup' && (
          <div>
            <h1 className="text-3xl font-black text-white mb-2">📝 Simulacro PAES</h1>
            <p className="text-slate-400 mb-8">Practica con preguntas de todas las materias en formato cronometrado</p>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {[
                { count: 10, label: 'Mini', time: '15 min', icon: '⚡' },
                { count: 20, label: 'Estándar', time: '30 min', icon: '📊' },
                { count: 40, label: 'Completo', time: '60 min', icon: '🏆' },
              ].map(opt => (
                <button key={opt.count}
                  onClick={() => setQuizCount(opt.count)}
                  className={`card text-center transition-all ${quizCount === opt.count ? 'card-active' : ''}`}>
                  <div className="text-3xl mb-2">{opt.icon}</div>
                  <div className="font-bold text-white">{opt.label}</div>
                  <div className="text-xs text-slate-400 mt-1">{opt.count} preguntas • {opt.time}</div>
                </button>
              ))}
            </div>

            <div className="card mb-6">
              <h3 className="font-bold text-white mb-3">📚 Materias incluidas</h3>
              <div className="flex flex-wrap gap-2">
                {SUBJECTS.map(s => (
                  <span key={s.id} className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg"
                    style={{ background: s.bgColor, color: s.color }}>
                    {s.icon} {s.shortName}
                  </span>
                ))}
              </div>
            </div>

            <button className="btn-primary text-lg px-10 py-4" onClick={startQuiz}>
              🚀 Iniciar simulacro
            </button>
          </div>
        )}

        {phase === 'quiz' && questions.length > 0 && (
          <div>
            {/* Progress bar + timer */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1 mr-6">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Pregunta {current + 1} de {questions.length}</span>
                  <span style={{ color: questions[current]?.subjectColor }}>{questions[current]?.subject}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${((current) / questions.length) * 100}%` }} />
                </div>
              </div>
              <div className={`glass rounded-xl px-4 py-2 text-center min-w-[80px] font-mono font-bold ${timeLeft < 60 ? 'text-red-400' : 'text-white'}`}>
                {mins}:{String(secs).padStart(2, '0')}
              </div>
            </div>

            {/* Question */}
            <div className="glass rounded-2xl p-6 mb-4">
              <p className="text-white font-medium leading-relaxed mb-6">
                {questions[current].question}
              </p>

              <div className="space-y-2">
                {questions[current].options.map((opt, idx) => {
                  let cls = 'option-card'
                  if (revealed) {
                    if (idx === questions[current].correct) cls += ' correct'
                    else if (idx === selected) cls += ' wrong'
                  } else if (selected === idx) {
                    cls += ' selected'
                  }
                  return (
                    <button key={idx} className={cls}
                      onClick={() => !revealed && setSelected(idx)}
                      disabled={revealed}>
                      <span className="font-bold mr-2 text-indigo-400">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  )
                })}
              </div>

              {revealed && (
                <div className={`mt-4 p-4 rounded-xl text-sm ${selected === questions[current].correct ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'}`}>
                  <p className="font-bold mb-1">
                    {selected === questions[current].correct ? '✅ ¡Correcto!' : '❌ Incorrecto'}
                  </p>
                  <p className="text-slate-300">{questions[current].explanation}</p>
                </div>
              )}
            </div>

            <div className="flex justify-between">
              {!revealed ? (
                <button className="btn-primary" onClick={handleAnswer} disabled={selected === null}>
                  Verificar →
                </button>
              ) : (
                <button className="btn-primary" onClick={handleNext}>
                  {current + 1 >= questions.length ? 'Ver resultados →' : 'Siguiente →'}
                </button>
              )}
              <button onClick={() => setPhase('results')} className="btn-ghost text-sm text-slate-500">
                Terminar
              </button>
            </div>
          </div>
        )}

        {phase === 'results' && (
          <div>
            <div className="glass rounded-3xl p-10 text-center mb-6">
              <div className="text-6xl mb-4">
                {score >= 80 ? '🏆' : score >= 60 ? '📊' : '💪'}
              </div>
              <h2 className="text-3xl font-black text-white mb-2">Resultado</h2>
              <p className="text-slate-400 mb-6">{getScoreLabel(score)}</p>

              <div className="text-7xl font-black mb-2" style={{ color: getScoreColor(score) }}>
                {score}%
              </div>
              <p className="text-slate-400 text-sm">
                {correct} correctas de {questions.length} preguntas
              </p>
            </div>

            {/* Per-answer review */}
            <div className="space-y-3 mb-6">
              <h3 className="font-bold text-white">Revisión de respuestas</h3>
              {questions.map((q, i) => {
                const isCorrect = answers[i] === q.correct
                return (
                  <div key={i} className="card p-4">
                    <div className="flex items-start gap-3">
                      <span className={`text-lg flex-shrink-0 ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                        {isCorrect ? '✓' : '✗'}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm text-white mb-1">{q.question}</p>
                        <p className="text-xs text-slate-500">
                          Tu respuesta: <span className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                            {answers[i] !== null ? q.options[answers[i]!] : 'Sin respuesta'}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p className="text-xs text-slate-400 mt-0.5">
                            Correcta: <span className="text-green-400">{q.options[q.correct]}</span>
                          </p>
                        )}
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${q.subjectColor}22`, color: q.subjectColor }}>
                        {q.subject}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex gap-3">
              <button className="btn-primary flex-1 justify-center" onClick={startQuiz}>
                🔄 Repetir simulacro
              </button>
              <button className="btn-secondary" onClick={() => setPhase('setup')}>
                Configurar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SimulacroPage() {
  return (
    <div className="flex">
      <Sidebar />
      <SimulacroContent />
    </div>
  )
}
