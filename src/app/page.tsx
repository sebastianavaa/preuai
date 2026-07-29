'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SUBJECTS } from '@/lib/subjects'
import { useApp } from '@/lib/context'

export default function LandingPage() {
  const { login } = useApp()
  const [showAuth, setShowAuth] = useState(false)
  const [isLogin, setIsLogin] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const stats = [
    { value: '4', label: 'Pruebas PAES' },
    { value: '50+', label: 'Lecciones' },
    { value: '200+', label: 'Ejercicios' },
    { value: '24/7', label: 'Tutor IA' },
  ]

  const features = [
    {
      icon: '🤖',
      title: 'Tutor IA Personalizado',
      desc: 'Pregúntale cualquier cosa a tu tutor IA en español chileno. Explica, corrige y motiva como un profesor particular disponible siempre.'
    },
    {
      icon: '📊',
      title: 'Progreso Inteligente',
      desc: 'Sigue tu avance en cada materia. El sistema identifica tus debilidades y te sugiere qué estudiar para maximizar tu puntaje.'
    },
    {
      icon: '⏱️',
      title: 'Simulacros PAES',
      desc: 'Practica con pruebas cronometradas en el mismo formato oficial del DEMRE. Analiza tus errores con explicaciones de IA.'
    },
    {
      icon: '🎯',
      title: 'Contenido Oficial DEMRE',
      desc: 'Todas las materias alineadas al temario oficial de la PAES: Lectora, M1, M2, Ciencias e Historia.'
    },
    {
      icon: '🔥',
      title: 'Gamificación',
      desc: 'Mantén tu racha de estudio, gana XP y desbloquea logros. Estudiar para la PAES nunca fue tan entretenido.'
    },
    {
      icon: '📱',
      title: 'Disponible en cualquier dispositivo',
      desc: 'Estudia desde tu computador, tablet o celular. Tu progreso siempre sincronizado y disponible.'
    },
  ]

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    login(name || 'Estudiante', email)
    setLoading(false)
    window.location.href = isLogin ? '/dashboard' : '/dashboard/onboarding'
  }

  return (
    <div className="min-h-screen" style={{ background: '#0f0f1a' }}>

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎓</span>
            <span className="text-xl font-bold gradient-text">RumboPAES</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <a href="#materias" className="hover:text-white transition-colors">Materias</a>
            <a href="#features" className="hover:text-white transition-colors">Características</a>
            <a href="#precios" className="hover:text-white transition-colors">Precios</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => { setShowAuth(true); setIsLogin(true) }}
              className="btn-ghost text-sm">
              Ingresar
            </button>
            <button onClick={() => { setShowAuth(true); setIsLogin(false) }}
              className="btn-primary text-sm py-2 px-4">
              Empezar gratis →
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background orbs */}
        <div className="orb orb-purple w-96 h-96 top-20 -left-20" />
        <div className="orb orb-pink w-80 h-80 bottom-20 -right-20" />
        <div className="orb orb-blue w-64 h-64 top-40 right-40" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 animate-fade-in"
            style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.4)', color: '#a5b4fc' }}>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            🇨🇱 El preuniversitario con IA más avanzado de Chile
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 animate-slide-up">
            Prepárate para la{' '}
            <span className="gradient-text text-glow">PAES</span>
            <br />con tu tutor IA
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up">
            Estudia Matemática, Lenguaje, Ciencias e Historia de forma autónoma.
            Un tutor de inteligencia artificial disponible <strong className="text-white">24/7</strong> para responder tus dudas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up">
            <button onClick={() => { setShowAuth(true); setIsLogin(false) }}
              className="btn-primary text-base px-8 py-4">
              🚀 Empezar gratis — sin tarjeta
            </button>
            <Link href="/dashboard" className="btn-secondary text-base px-8 py-4">
              Ver demo →
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <div className="text-3xl font-black gradient-text">{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Materias ── */}
      <section id="materias" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">
              Todas las pruebas <span className="gradient-text">PAES</span>
            </h2>
            <p className="text-slate-400 text-lg">Contenido alineado al temario oficial del DEMRE</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SUBJECTS.map((subject) => (
              <div key={subject.id} className="card group cursor-pointer"
                style={{ '--subject-color': subject.color } as React.CSSProperties}
                onClick={() => { setShowAuth(true); setIsLogin(false) }}>
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{subject.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg mb-1">{subject.name}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{subject.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                  <span>{subject.units.length} unidades</span>
                  <span>•</span>
                  <span>{subject.units.reduce((a, u) => a + u.lessons.length, 0)} lecciones</span>
                </div>
                <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full w-0 group-hover:w-full transition-all duration-700"
                    style={{ background: `linear-gradient(90deg, ${subject.color}, ${subject.color}88)` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-24 px-6" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">
              ¿Por qué <span className="gradient-text">RumboPAES</span>?
            </h2>
            <p className="text-slate-400 text-lg">La diferencia entre un buen puntaje y uno excelente</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="precios" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black mb-4">Elige tu compromiso, no un plan complicado</h2>
            <p className="text-slate-400 text-lg">Un preuniversitario presencial cuesta desde $650.000 al año. RumboPAES: desde $47.880.</p>
          </div>

          {/* Trial banner */}
          <div className="rounded-2xl p-5 mb-10 flex items-center gap-4 flex-wrap justify-center text-center sm:text-left sm:justify-start"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}>
            <span className="text-3xl">🎁</span>
            <div className="flex-1">
              <p className="font-bold text-white">Prueba gratis 10 días</p>
              <p className="text-sm text-slate-400">Hasta 20 preguntas/día al tutor IA. Sin tarjeta de crédito.</p>
            </div>
            <button onClick={() => { setShowAuth(true); setIsLogin(false) }} className="btn-secondary text-sm py-2.5">
              Empezar prueba gratis
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: '3 meses', price: '$5.990', period: 'CLP/mes', total: 'Total $17.970',
                note: 'Ideal si te quedan pocos meses para la PAES',
                highlight: false
              },
              {
                name: '6 meses', price: '$4.990', period: 'CLP/mes', total: 'Total $29.940',
                note: 'El equilibrio justo entre precio y preparación',
                highlight: true
              },
              {
                name: '12 meses', price: '$3.990', period: 'CLP/mes', total: 'Total $47.880 · todo el año',
                note: 'El mejor precio por mes — compromiso máximo',
                highlight: false
              }
            ].map((plan) => (
              <div key={plan.name}
                className={`rounded-2xl p-6 flex flex-col ${plan.highlight ? 'glow-purple' : ''}`}
                style={{
                  background: plan.highlight ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
                  border: plan.highlight ? '1px solid rgba(99,102,241,0.5)' : '1px solid rgba(255,255,255,0.07)'
                }}>
                {plan.highlight && (
                  <div className="text-xs font-bold text-indigo-400 mb-3 uppercase tracking-wider">⭐ Más elegido</div>
                )}
                <div className="text-xl font-bold text-white mb-1">Plan {plan.name}</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className="text-4xl font-black gradient-text">{plan.price}</span>
                  <span className="text-slate-500 text-sm pb-1">{plan.period}</span>
                </div>
                <p className="text-xs text-slate-500 mb-6">{plan.total}</p>
                <ul className="space-y-3 flex-1 mb-6">
                  {['Todas las materias', 'Tutor IA ilimitado', 'Simulacros PAES', 'Diagnóstico inicial personalizado', 'Progreso detallado'].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="text-green-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-500 mb-4">{plan.note}</p>
                <button onClick={() => { setShowAuth(true); setIsLogin(false) }}
                  className={plan.highlight ? 'btn-primary w-full justify-center' : 'btn-secondary w-full justify-center'}>
                  Elegir plan {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-black mb-4">
            Tu futuro universitario<br />
            <span className="gradient-text">empieza hoy</span>
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Únete y empieza a estudiar con IA. Sin tarjeta de crédito.
          </p>
          <button onClick={() => { setShowAuth(true); setIsLogin(false) }}
            className="btn-primary text-lg px-10 py-5">
            🚀 Crear cuenta gratis
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 px-6 border-t border-white/5 text-center text-slate-600 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span>🎓</span>
          <span className="font-bold text-slate-400">RumboPAES</span>
        </div>
        <p>© 2026 RumboPAES — El preuniversitario con IA para Chile 🇨🇱</p>
      </footer>

      {/* ── Auth Modal ── */}
      {showAuth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
          <div className="glass-strong rounded-3xl p-8 w-full max-w-md animate-slide-up">
            <button onClick={() => setShowAuth(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white text-2xl leading-none">&times;</button>

            <div className="text-center mb-6">
              <div className="text-4xl mb-3">🎓</div>
              <h2 className="text-2xl font-bold text-white">
                {isLogin ? 'Bienvenido de vuelta' : 'Empezar gratis'}
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                {isLogin ? 'Ingresa a tu cuenta' : 'Sin tarjeta de crédito requerida'}
              </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Tu nombre</label>
                  <input
                    className="input-field"
                    placeholder="Ej: Valentina Rojas"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required={!isLogin}
                  />
                </div>
              )}
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Email</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
              {isLogin && (
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Contraseña</label>
                  <input type="password" className="input-field" placeholder="••••••••" />
                </div>
              )}
              <button type="submit" className="btn-primary w-full justify-center py-4 mt-2"
                disabled={loading}>
                {loading ? '⏳ Cargando...' : isLogin ? 'Ingresar →' : '🚀 Crear cuenta gratis'}
              </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-4">
              {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
              <button onClick={() => setIsLogin(!isLogin)}
                className="text-indigo-400 hover:text-indigo-300 font-medium">
                {isLogin ? 'Regístrate gratis' : 'Ingresar'}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
