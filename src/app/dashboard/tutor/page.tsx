'use client'
import { useState, useRef, useEffect } from 'react'
import { SUBJECTS } from '@/lib/subjects'
import Sidebar from '@/components/Sidebar'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTED_QUESTIONS = [
  '¿Cómo resuelvo ecuaciones cuadráticas?',
  '¿Cuál es la diferencia entre célula procariota y eucariota?',
  '¿Qué es el teorema de Pitágoras?',
  '¿Cuándo fue la Independencia de Chile?',
  '¿Cómo identifico el tipo de texto en la PAES?',
  '¿Qué son las razones trigonométricas?',
]

function TutorContent() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '¡Hola! Soy tu tutor IA de RumboPAES 🤖\n\nEstoy aquí para ayudarte a prepararte para la PAES. Puedes preguntarme cualquier cosa sobre Matemática, Lenguaje, Ciencias o Historia. ¿Por dónde empezamos?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text: string) => {
    if (!text.trim() || loading) return

    const userMsg: Message = { role: 'user', content: text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
          lessonContext: selectedSubject
            ? SUBJECTS.find(s => s.id === selectedSubject)?.name
            : null
        })
      })

      const data = await res.json()
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.message || data.error || 'Error al conectar con el tutor.'
      }])
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '❌ Error de conexión. Por favor intenta nuevamente.'
      }])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  return (
    <div className="pl-64 h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/5 glass flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl glow-purple"
            style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
            🤖
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Tutor IA</h1>
            <div className="flex items-center gap-1.5 text-xs text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Disponible 24/7
            </div>
          </div>
        </div>

        {/* Subject filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Contexto:</span>
          <select
            className="input-field text-sm py-1.5 w-auto"
            value={selectedSubject || ''}
            onChange={e => setSelectedSubject(e.target.value || null)}>
            <option value="">General</option>
            {SUBJECTS.map(s => (
              <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm mr-2 flex-shrink-0 mt-1"
                style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
                🤖
              </div>
            )}
            <div className={msg.role === 'user' ? 'bubble-user' : 'bubble-ai'}>
              {msg.content.split('\n').map((line, j) => (
                <span key={j}>{line}{j < msg.content.split('\n').length - 1 && <br />}</span>
              ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-2 animate-fade-in">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}>
              🤖
            </div>
            <div className="bubble-ai flex items-center gap-1.5">
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested questions */}
      {messages.length <= 1 && (
        <div className="px-6 py-3 flex gap-2 flex-wrap border-t border-white/5">
          {SUGGESTED_QUESTIONS.map(q => (
            <button key={q}
              onClick={() => send(q)}
              className="text-xs px-3 py-1.5 rounded-full transition-all hover:text-white"
              style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', color: '#a5b4fc' }}>
              {q}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-4 border-t border-white/5 glass">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <input
            ref={inputRef}
            className="input-field flex-1"
            placeholder="Escribe tu pregunta aquí... (Enter para enviar)"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button
            className="btn-primary px-5"
            onClick={() => send(input)}
            disabled={loading || !input.trim()}>
            {loading ? '⏳' : '→'}
          </button>
        </div>
        <p className="text-center text-xs text-slate-600 mt-2">
          El tutor IA puede cometer errores. Siempre verifica con tus apuntes o consulta con tu profesor.
        </p>
      </div>
    </div>
  )
}

export default function TutorPage() {
  return (
    <div className="flex">
      <Sidebar />
      <TutorContent />
    </div>
  )
}
