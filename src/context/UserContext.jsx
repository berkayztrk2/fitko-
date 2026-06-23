import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  calcBMI, bmiCategory, calcBMR, calcTDEE, targetCalories, calcMacros,
  waterTarget, GOALS,
} from '../lib/calc'

const UserContext = createContext(null)

const STORAGE_KEY = 'fitkoc-profile'
const LOG_KEY = 'fitkoc-workout-log'
const PROG_KEY = 'fitkoc-selected-program'
const CUSTOM_KEY = 'fitkoc-custom-programs'

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}
function loadLog() {
  try {
    const raw = localStorage.getItem(LOG_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch { return {} }
}

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(loadProfile)

  // Günlük takip durumu (oturum içi)
  const [meals, setMeals] = useState([])
  const [waterMl, setWaterMl] = useState(0)
  const [burnedCal, setBurnedCal] = useState(0)

  // workoutLog: { [exId]: [{ date, sets: [{ weight, reps }] }, ...] }
  const [workoutLog, setWorkoutLog] = useState(loadLog)

  // Seçili program ID (null = henüz seçilmedi)
  const [selectedProgram, setSelectedProgramState] = useState(() => {
    try { return localStorage.getItem(PROG_KEY) || null } catch { return null }
  })

  // Kullanıcının özel programları
  const [customPrograms, setCustomProgramsState] = useState(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch { return {} }
  })

  useEffect(() => {
    if (profile) localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem(LOG_KEY, JSON.stringify(workoutLog))
  }, [workoutLog])

  useEffect(() => {
    if (selectedProgram) localStorage.setItem(PROG_KEY, selectedProgram)
    else localStorage.removeItem(PROG_KEY)
  }, [selectedProgram])

  useEffect(() => {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(customPrograms))
  }, [customPrograms])

  // Profil tamamlandığında türetilmiş değerleri hesapla
  const derived = useMemo(() => {
    if (!profile) return null
    const bmi = calcBMI(profile.heightCm, profile.weightKg)
    const cat = bmiCategory(bmi)
    const bmr = calcBMR(profile)
    const tdee = calcTDEE(bmr, profile.activity)
    const targetCal = targetCalories(tdee, profile.goal)
    const macros = calcMacros(targetCal, profile.weightKg, profile.goal)
    const water = waterTarget(profile.weightKg, profile.activity)
    const goalInfo = GOALS[profile.goal]
    return { bmi, cat, bmr, tdee, targetCal, macros, water, goalInfo }
  }, [profile])

  const consumed = useMemo(() => {
    return meals.reduce(
      (acc, m) => ({
        calories: acc.calories + (m.calories || 0),
        protein: acc.protein + (m.protein || 0),
        carbs: acc.carbs + (m.carbs || 0),
        fat: acc.fat + (m.fat || 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    )
  }, [meals])

  const completeOnboarding = (data) => setProfile(data)
  const setSelectedProgram = (id) => setSelectedProgramState(id)

  const saveCustomProgram = (prog) => {
    setCustomProgramsState(prev => ({ ...prev, [prog.id]: prog }))
  }
  const deleteCustomProgram = (id) => {
    setCustomProgramsState(prev => {
      const next = { ...prev }
      delete next[id]
      return next
    })
    if (selectedProgram === id) setSelectedProgramState(null)
  }

  const resetProfile = () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(LOG_KEY)
    localStorage.removeItem(PROG_KEY)
    localStorage.removeItem(CUSTOM_KEY)
    setProfile(null)
    setMeals([])
    setWaterMl(0)
    setBurnedCal(0)
    setWorkoutLog({})
    setSelectedProgramState(null)
    setCustomProgramsState({})
  }

  const addMeal = (meal) => setMeals((prev) => [...prev, { id: Date.now(), ...meal }])
  const removeMeal = (id) => setMeals((prev) => prev.filter((m) => m.id !== id))
  const addWater = (ml) => setWaterMl((prev) => Math.max(0, prev + ml))
  const resetWater = () => setWaterMl(0)

  // --- Workout log helpers ---
  const todayKey = () => new Date().toISOString().slice(0, 10)

  // Belirli egzersiz için bugünkü oturumu döndürür (yoksa boş sets dizisiyle yarat)
  const todaySession = (exId) => {
    const list = workoutLog[exId] || []
    const t = todayKey()
    const found = list.find((s) => s.date === t)
    return found || { date: t, sets: [] }
  }

  const lastSession = (exId) => {
    const list = workoutLog[exId] || []
    // bugünden önceki en yeni oturum
    const t = todayKey()
    return list.filter((s) => s.date !== t).slice(-1)[0] || null
  }

  // Bir set ekle/güncelle. setIdx verilmezse sona ekler.
  const recordSet = (exId, setIdx, set) => {
    setWorkoutLog((prev) => {
      const list = prev[exId] || []
      const t = todayKey()
      let session = list.find((s) => s.date === t)
      let nextList
      if (session) {
        const nextSets = [...session.sets]
        if (setIdx == null || setIdx >= nextSets.length) {
          nextSets.push(set)
        } else {
          nextSets[setIdx] = set
        }
        const nextSession = { ...session, sets: nextSets }
        nextList = list.map((s) => (s.date === t ? nextSession : s))
      } else {
        nextList = [...list, { date: t, sets: [set] }]
      }
      return { ...prev, [exId]: nextList }
    })
  }

  const clearTodaySets = (exId) => {
    setWorkoutLog((prev) => {
      const list = prev[exId] || []
      const t = todayKey()
      return { ...prev, [exId]: list.filter((s) => s.date !== t) }
    })
  }

  // Tek RM (Epley)
  const oneRM = (weight, reps) => {
    if (!weight || !reps) return 0
    return Math.round(weight * (1 + reps / 30))
  }

  // En iyi set (max kilo × tekrar)
  const bestSet = (exId) => {
    const list = workoutLog[exId] || []
    let best = null
    for (const s of list) {
      for (const set of s.sets) {
        const rm = oneRM(set.weight, set.reps)
        if (!best || rm > best.rm) best = { ...set, rm, date: s.date }
      }
    }
    return best
  }

  const value = {
    profile, derived, consumed,
    meals, waterMl, burnedCal,
    completeOnboarding, resetProfile,
    addMeal, removeMeal, addWater, resetWater, setBurnedCal,
    // workout
    workoutLog, todaySession, lastSession,
    recordSet, clearTodaySets, oneRM, bestSet,
    // program
    selectedProgram, setSelectedProgram,
    customPrograms, saveCustomProgram, deleteCustomProgram,
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be used within UserProvider')
  return ctx
}
