// Hedefe ve haftalık frekansa göre antrenman programları
// Her program: günler, her gün odak bölge ve egzersiz listesi (set/tekrar ile)

export const PROGRAMS = {

  // 6 gün — İleri seviye
  ppl: {
    id: 'ppl',
    name: 'Push / Pull / Legs',
    short: 'PPL',
    desc: 'Haftada 5-6 gün için. Hareket dinamiğine göre gruplandırma.',
    frequency: 6,
    level: 'İleri',
    forGoals: ['muscle', 'gain'],
    days: [
      {
        day: 'Pazartesi', focus: 'Push A',
        exercises: [
          { ex: 'bench', sets: 4, reps: '6-8' },
          { ex: 'inclineDbPress', sets: 3, reps: '8-10' },
          { ex: 'dbShoulderPress', sets: 3, reps: '8-10' },
          { ex: 'lateralRaise', sets: 4, reps: '12-15' },
          { ex: 'tricepsPushdown', sets: 3, reps: '10-12' },
        ],
      },
      {
        day: 'Salı', focus: 'Pull A',
        exercises: [
          { ex: 'deadlift', sets: 4, reps: '5' },
          { ex: 'pullup', sets: 4, reps: '6-10' },
          { ex: 'barbellRow', sets: 3, reps: '8-10' },
          { ex: 'facePull', sets: 3, reps: '12-15' },
          { ex: 'curl', sets: 3, reps: '10-12' },
        ],
      },
      {
        day: 'Çarşamba', focus: 'Legs A',
        exercises: [
          { ex: 'squat', sets: 4, reps: '6-8' },
          { ex: 'rdl', sets: 3, reps: '8-10' },
          { ex: 'legPress', sets: 3, reps: '10-12' },
          { ex: 'legCurl', sets: 3, reps: '10-12' },
          { ex: 'calfRaise', sets: 4, reps: '15-20' },
        ],
      },
      {
        day: 'Perşembe', focus: 'Push B',
        exercises: [
          { ex: 'inclineBench', sets: 4, reps: '6-8' },
          { ex: 'dbBench', sets: 3, reps: '8-10' },
          { ex: 'dips', sets: 3, reps: '8-12' },
          { ex: 'cableFly', sets: 3, reps: '12-15' },
          { ex: 'overheadExtension', sets: 3, reps: '10-12' },
        ],
      },
      {
        day: 'Cuma', focus: 'Pull B',
        exercises: [
          { ex: 'chinup', sets: 4, reps: '6-10' },
          { ex: 'tbarRow', sets: 3, reps: '8-10' },
          { ex: 'latPulldown', sets: 3, reps: '10-12' },
          { ex: 'reverseFly', sets: 3, reps: '12-15' },
          { ex: 'hammerCurl', sets: 3, reps: '10-12' },
        ],
      },
      {
        day: 'Cumartesi', focus: 'Legs B',
        exercises: [
          { ex: 'frontSquat', sets: 4, reps: '6-8' },
          { ex: 'lunge', sets: 3, reps: '10' },
          { ex: 'legExtension', sets: 3, reps: '12-15' },
          { ex: 'rdl', sets: 3, reps: '8-10' },
          { ex: 'hangingLegRaise', sets: 3, reps: '10-15' },
        ],
      },
    ],
  },

  // 4 gün — Orta-İleri
  upperLower: {
    id: 'upperLower',
    name: 'Upper / Lower',
    short: 'U/L',
    desc: 'Haftada 4 gün için ideal denge.',
    frequency: 4,
    level: 'Orta',
    forGoals: ['muscle', 'gain', 'maintain'],
    days: [
      {
        day: 'Pazartesi', focus: 'Upper A',
        exercises: [
          { ex: 'bench', sets: 4, reps: '6-8' },
          { ex: 'barbellRow', sets: 4, reps: '6-8' },
          { ex: 'dbShoulderPress', sets: 3, reps: '8-10' },
          { ex: 'latPulldown', sets: 3, reps: '10-12' },
          { ex: 'curl', sets: 3, reps: '10-12' },
          { ex: 'tricepsPushdown', sets: 3, reps: '10-12' },
        ],
      },
      {
        day: 'Salı', focus: 'Lower A',
        exercises: [
          { ex: 'squat', sets: 4, reps: '6-8' },
          { ex: 'rdl', sets: 3, reps: '8-10' },
          { ex: 'legPress', sets: 3, reps: '10-12' },
          { ex: 'legCurl', sets: 3, reps: '10-12' },
          { ex: 'calfRaise', sets: 4, reps: '15-20' },
        ],
      },
      {
        day: 'Perşembe', focus: 'Upper B',
        exercises: [
          { ex: 'inclineBench', sets: 4, reps: '6-8' },
          { ex: 'pullup', sets: 4, reps: '6-10' },
          { ex: 'lateralRaise', sets: 4, reps: '12-15' },
          { ex: 'dumbbellRow', sets: 3, reps: '8-10' },
          { ex: 'hammerCurl', sets: 3, reps: '10-12' },
          { ex: 'skullCrusher', sets: 3, reps: '8-10' },
        ],
      },
      {
        day: 'Cuma', focus: 'Lower B',
        exercises: [
          { ex: 'deadlift', sets: 4, reps: '5' },
          { ex: 'frontSquat', sets: 3, reps: '8-10' },
          { ex: 'lunge', sets: 3, reps: '10' },
          { ex: 'legExtension', sets: 3, reps: '12-15' },
          { ex: 'plank', sets: 3, reps: '45sn' },
        ],
      },
    ],
  },

  // 3 gün — Başlangıç & Orta
  fullBody: {
    id: 'fullBody',
    name: 'Full Body',
    short: 'FB',
    desc: 'Haftada 3 gün, bileşke odaklı. Yeni başlayanlara ideal.',
    frequency: 3,
    level: 'Başlangıç',
    forGoals: ['lose', 'maintain', 'muscle'],
    days: [
      {
        day: 'Pazartesi', focus: 'Tüm Vücut A',
        exercises: [
          { ex: 'squat', sets: 4, reps: '6-8' },
          { ex: 'bench', sets: 4, reps: '6-8' },
          { ex: 'barbellRow', sets: 3, reps: '8-10' },
          { ex: 'ohp', sets: 3, reps: '8-10' },
          { ex: 'plank', sets: 3, reps: '45sn' },
        ],
      },
      {
        day: 'Çarşamba', focus: 'Tüm Vücut B',
        exercises: [
          { ex: 'deadlift', sets: 3, reps: '5' },
          { ex: 'inclineDbPress', sets: 3, reps: '8-10' },
          { ex: 'pullup', sets: 3, reps: '6-10' },
          { ex: 'lateralRaise', sets: 3, reps: '12-15' },
          { ex: 'curl', sets: 3, reps: '10-12' },
        ],
      },
      {
        day: 'Cuma', focus: 'Tüm Vücut C',
        exercises: [
          { ex: 'frontSquat', sets: 3, reps: '8-10' },
          { ex: 'dips', sets: 3, reps: '8-12' },
          { ex: 'tbarRow', sets: 3, reps: '8-10' },
          { ex: 'rdl', sets: 3, reps: '8-10' },
          { ex: 'tricepsPushdown', sets: 3, reps: '10-12' },
        ],
      },
    ],
  },

  // Ekipmansız ev programı
  home: {
    id: 'home',
    name: 'Ev — Ekipmansız',
    short: 'Ev',
    desc: 'Hiç ekipman gerekmez, her yerde uygulanabilir.',
    frequency: 3,
    level: 'Başlangıç',
    forGoals: ['lose', 'maintain'],
    days: [
      {
        day: 'Pazartesi', focus: 'Üst Vücut',
        exercises: [
          { ex: 'pushup', sets: 4, reps: '12-15' },
          { ex: 'plank', sets: 3, reps: '45sn' },
        ],
      },
      {
        day: 'Çarşamba', focus: 'Alt Vücut',
        exercises: [
          { ex: 'lunge', sets: 4, reps: '12' },
          { ex: 'plank', sets: 3, reps: '60sn' },
        ],
      },
      {
        day: 'Cuma', focus: 'Tüm Vücut',
        exercises: [
          { ex: 'pushup', sets: 3, reps: '15' },
          { ex: 'lunge', sets: 3, reps: '10' },
          { ex: 'plank', sets: 3, reps: '60sn' },
        ],
      },
    ],
  },
}

// Haftalık frekansa göre öneri
export function recommendByFrequency(freq) {
  if (freq >= 5) return 'ppl'
  if (freq === 4) return 'upperLower'
  return 'fullBody'
}

// Kullanıcının hedefine göre önerilen program
export function recommendedProgram(goalKey) {
  if (goalKey === 'gain' || goalKey === 'muscle') return 'upperLower'
  return 'fullBody'
}

export const PROGRAM_LIST = Object.values(PROGRAMS)
