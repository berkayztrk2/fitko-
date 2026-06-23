// Hedefe göre antrenman programları
// Her program: günler, her gün odak bölge ve egzersiz listesi (set/tekrar ile)

export const PROGRAMS = {
  // Kilo alma & kas kazanma için hacim programı
  volume: {
    id: 'volume',
    name: 'Hacim',
    desc: 'Kas ve kilo kazanımı için 4 gün',
    forGoals: ['gain', 'muscle'],
    days: [
      {
        day: 'Pazartesi', focus: 'Göğüs & Triceps',
        exercises: [
          { ex: 'bench', sets: 4, reps: '8' },
          { ex: 'pushup', sets: 3, reps: '15' },
          { ex: 'curl', sets: 3, reps: '12' },
        ],
      },
      {
        day: 'Çarşamba', focus: 'Sırt & Biceps',
        exercises: [
          { ex: 'deadlift', sets: 4, reps: '5' },
          { ex: 'pullup', sets: 4, reps: 'max' },
          { ex: 'curl', sets: 4, reps: '12' },
        ],
      },
      {
        day: 'Perşembe', focus: 'Bacak (Quad odak)',
        exercises: [
          { ex: 'squat', sets: 5, reps: '5' },
          { ex: 'rdl', sets: 4, reps: '10' },
        ],
      },
      {
        day: 'Cumartesi', focus: 'Omuz',
        exercises: [
          { ex: 'ohp', sets: 4, reps: '8' },
          { ex: 'pushup', sets: 3, reps: '12' },
        ],
      },
    ],
  },

  // Kilo verme için kuvvet + kondisyon
  strength: {
    id: 'strength',
    name: 'Kuvvet',
    desc: 'Yağ yakımı için bileşik hareketler',
    forGoals: ['lose', 'maintain'],
    days: [
      {
        day: 'Pazartesi', focus: 'Tüm vücut A',
        exercises: [
          { ex: 'squat', sets: 4, reps: '6' },
          { ex: 'bench', sets: 4, reps: '6' },
          { ex: 'pullup', sets: 3, reps: 'max' },
        ],
      },
      {
        day: 'Çarşamba', focus: 'Tüm vücut B',
        exercises: [
          { ex: 'deadlift', sets: 4, reps: '5' },
          { ex: 'ohp', sets: 4, reps: '6' },
          { ex: 'curl', sets: 3, reps: '12' },
        ],
      },
      {
        day: 'Cuma', focus: 'Tüm vücut C',
        exercises: [
          { ex: 'squat', sets: 3, reps: '8' },
          { ex: 'pushup', sets: 4, reps: '15' },
          { ex: 'rdl', sets: 3, reps: '12' },
        ],
      },
    ],
  },

  // Ekipmansız ev programı
  home: {
    id: 'home',
    name: 'Ev',
    desc: 'Ekipmansız, her yerde',
    forGoals: ['lose', 'maintain', 'muscle', 'gain'],
    days: [
      {
        day: 'Pazartesi', focus: 'Üst vücut',
        exercises: [
          { ex: 'pushup', sets: 4, reps: '15' },
          { ex: 'curl', sets: 3, reps: '15' },
        ],
      },
      {
        day: 'Çarşamba', focus: 'Alt vücut',
        exercises: [
          { ex: 'squat', sets: 4, reps: '20' },
          { ex: 'rdl', sets: 3, reps: '15' },
        ],
      },
    ],
  },
}

// Kullanıcının hedefine göre önerilen program
export function recommendedProgram(goalKey) {
  if (goalKey === 'gain' || goalKey === 'muscle') return 'volume'
  return 'strength'
}

export const PROGRAM_LIST = Object.values(PROGRAMS)
