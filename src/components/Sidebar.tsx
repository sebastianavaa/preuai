'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useApp } from '@/lib/context'

const navItems = [
  { href: '/dashboard', icon: '🏠', label: 'Inicio' },
  { href: '/dashboard/subjects', icon: '📚', label: 'Materias' },
  { href: '/dashboard/tutor', icon: '🤖', label: 'Tutor IA' },
  { href: '/dashboard/simulacro', icon: '📝', label: 'Simulacro' },
  { href: '/dashboard/progress', icon: '📊', label: 'Mi Progreso' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, totalXP, streak, logout } = useApp()

  return (
    <aside className="fixed left-0 top-0 h-full w-64 glass border-r border-white/5 flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🎓</span>
          <span className="text-xl font-bold gradient-text">RumboPAES</span>
        </Link>
      </div>

      {/* User info */}
      <div className="p-4 mx-3 mt-3 rounded-2xl" style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold"
            style={{ background: 'linear-gradient(135deg, #6366f1, #a78bfa)' }}>
            {user?.name?.[0]?.toUpperCase() || '?'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm truncate">{user?.name || 'Estudiante'}</p>
            <p className="text-indigo-400 text-xs truncate">{user?.email || ''}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3">
          <div className="streak-badge">
            🔥 {streak} días
          </div>
          <div className="text-xs text-slate-400">
            ⚡ <span className="text-yellow-400 font-bold">{totalXP}</span> XP
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 mt-2">
        {navItems.map(item => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}
              className={`sidebar-item ${isActive ? 'active' : ''}`}>
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
              {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/5">
        <button onClick={logout}
          className="sidebar-item w-full text-sm text-slate-500 hover:text-red-400">
          <span>🚪</span> Cerrar sesión
        </button>
      </div>
    </aside>
  )
}
