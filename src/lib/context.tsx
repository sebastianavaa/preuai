'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────
interface LessonProgress {
  completed: boolean
  score?: number
  completedAt?: string
}

interface SubjectProgress {
  [lessonId: string]: LessonProgress
}

interface UserProgress {
  [subjectId: string]: SubjectProgress
}

export interface SubjectDiagnostic {
  selfRating: number // 1 (débil) - 3 (fuerte), autoevaluación del estudiante
  quizCorrect: boolean // resultado del ejercicio real de diagnóstico
  combinedScore: number // promedio de selfRating y quiz (1-3). Menor = mayor prioridad de refuerzo
}

export interface DiagnosticResult {
  grade: string
  careerTrack: string
  subjects: Record<string, SubjectDiagnostic>
  completedAt: string
}

interface AppContextType {
  user: { name: string; email: string } | null
  progress: UserProgress
  streak: number
  totalXP: number
  diagnostic: DiagnosticResult | null
  markLessonComplete: (subjectId: string, lessonId: string, score?: number) => void
  getLessonProgress: (subjectId: string, lessonId: string) => LessonProgress | undefined
  getSubjectCompletionPercent: (subjectId: string, totalLessons: number) => number
  saveDiagnostic: (result: DiagnosticResult) => void
  login: (name: string, email: string) => void
  logout: () => void
}

// ─── Context ──────────────────────────────────────────────────────────────
const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)
  const [progress, setProgress] = useState<UserProgress>({})
  const [streak, setStreak] = useState(0)
  const [totalXP, setTotalXP] = useState(0)
  const [diagnostic, setDiagnostic] = useState<DiagnosticResult | null>(null)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('rumbopaes_user')
      const savedProgress = localStorage.getItem('rumbopaes_progress')
      const savedStreak = localStorage.getItem('rumbopaes_streak')
      const savedXP = localStorage.getItem('rumbopaes_xp')
      const savedDiagnostic = localStorage.getItem('rumbopaes_diagnostic')

      if (savedUser) setUser(JSON.parse(savedUser))
      if (savedProgress) setProgress(JSON.parse(savedProgress))
      if (savedStreak) setStreak(parseInt(savedStreak))
      if (savedXP) setTotalXP(parseInt(savedXP))
      if (savedDiagnostic) setDiagnostic(JSON.parse(savedDiagnostic))
    } catch { /* ignore parse errors */ }
  }, [])

  const login = (name: string, email: string) => {
    const userData = { name, email }
    setUser(userData)
    setStreak(3) // demo streak
    setTotalXP(450) // demo XP
    localStorage.setItem('rumbopaes_user', JSON.stringify(userData))
    localStorage.setItem('rumbopaes_streak', '3')
    localStorage.setItem('rumbopaes_xp', '450')
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('rumbopaes_user')
  }

  const markLessonComplete = (subjectId: string, lessonId: string, score?: number) => {
    setProgress(prev => {
      const updated = {
        ...prev,
        [subjectId]: {
          ...(prev[subjectId] || {}),
          [lessonId]: {
            completed: true,
            score,
            completedAt: new Date().toISOString()
          }
        }
      }
      localStorage.setItem('rumbopaes_progress', JSON.stringify(updated))
      return updated
    })
    setTotalXP(prev => {
      const newXP = prev + 50
      localStorage.setItem('rumbopaes_xp', String(newXP))
      return newXP
    })
  }

  const getLessonProgress = (subjectId: string, lessonId: string) => {
    return progress[subjectId]?.[lessonId]
  }

  const getSubjectCompletionPercent = (subjectId: string, totalLessons: number) => {
    if (!progress[subjectId] || totalLessons === 0) return 0
    const completed = Object.values(progress[subjectId]).filter(l => l.completed).length
    return Math.round((completed / totalLessons) * 100)
  }

  const saveDiagnostic = (result: DiagnosticResult) => {
    setDiagnostic(result)
    localStorage.setItem('rumbopaes_diagnostic', JSON.stringify(result))
  }

  return (
    <AppContext.Provider value={{
      user, progress, streak, totalXP, diagnostic,
      markLessonComplete, getLessonProgress,
      getSubjectCompletionPercent, saveDiagnostic, login, logout
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
