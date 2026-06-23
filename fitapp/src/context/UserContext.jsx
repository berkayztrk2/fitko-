import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  calcBMI, bmiCategory, calcBMR, calcTDEE, targetCalories, calcMacros,
  waterTarget, GOALS,
} from '../lib/calc'

const UserContext = createContext(null)

const STORAGE_KEY = 'fitkoc-profile'

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(loadProfile)

  // Günlük takip durumu (oturum içi; gerçek uygulamada tarihe göre saklanır)
  const [meals, setMeals] = useState([])
  const [waterMl, setWaterMl] = useState(0)
  const [burnedCal, setBurnedCal] = useState(0)

  useEffect(() => {
    if (profile) localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  }, [profile])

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

  // Günlük tüketilen kalori ve makrolar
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
  const resetProfile = () => {
    localStorage.removeItem(STORAGE_KEY)
    setProfile(null)
    setMeals([])
    setWaterMl(0)
    setBurnedCal(0)
  }

  const addMeal = (meal) =>
    setMeals((prev) => [...prev, { id: Date.now(), ...meal }])
  const removeMeal = (id) =>
    setMeals((prev) => prev.filter((m) => m.id !== id))
  const addWater = (ml) =>
    setWaterMl((prev) => Math.max(0, prev + ml))
  const resetWater = () => setWaterMl(0)

  const value = {
    profile, derived, consumed,
    meals, waterMl, burnedCal,
    completeOnboarding, resetProfile,
    addMeal, removeMeal, addWater, resetWater, setBurnedCal,
  }

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error('useUser must be used within UserProvider')
  return ctx
}
