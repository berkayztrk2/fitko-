// Egzersiz veritabanı
// Her egzersiz: hedef kaslar (primer/yardımcı/stabilizatör), adımlar, ipuçları,
// animasyon tipi ve aktive olan kas bölgeleri (MuscleMap için).
//
// Kas bölgesi anahtarları MuscleMap bileşenindeki PARTS ile eşleşir.
// Renk rolü: 'primary' (kırmızı), 'secondary' (mavi), 'stabilizer' (gri)

export const MUSCLE_ROLE = {
  primary: { color: '#D94040', label: 'Primer' },
  secondary: { color: '#2E7DC4', label: 'Yardımcı' },
  stabilizer: { color: '#7A7A7A', label: 'Stabilizatör' },
}

export const EXERCISES = {
  squat: {
    id: 'squat',
    name: 'Squat',
    category: 'legs',
    difficulty: 'Zor',
    animation: 'squat',
    front: {
      f_quad_l: 'primary', f_quad_r: 'primary', f_hip: 'primary',
      f_addc: 'secondary', f_kn_l: 'secondary', f_kn_r: 'secondary',
      f_core: 'stabilizer', f_oblq_l: 'stabilizer', f_oblq_r: 'stabilizer',
    },
    back: {
      b_glute: 'primary', b_ham_l: 'secondary', b_ham_r: 'secondary',
      b_calf_l: 'secondary', b_calf_r: 'secondary',
      b_erect: 'stabilizer', b_lo_bk: 'stabilizer',
    },
    legend: [
      { role: 'primary', name: 'Quadriceps' },
      { role: 'primary', name: 'Gluteus' },
      { role: 'secondary', name: 'Hamstring' },
      { role: 'secondary', name: 'Adduktör' },
      { role: 'stabilizer', name: 'Core / Erektör' },
    ],
    steps: [
      { t: 'Pozisyon al', s: 'Bar trapeziusa, ayaklar omuz genişliğinde, parmaklar 30° dışa' },
      { t: 'Nefes ve kilit', s: 'Derin nefes al, karın içe bas (Valsalva), sırt nötr tut' },
      { t: 'Çömel', s: 'Kalça geri-aşağı, diz parmak yönünde, uyluk paralel veya altı' },
      { t: 'Kalk', s: 'Topuktan patlayıcı it, kalça ve diz eş zamanlı aç' },
    ],
    tips: [
      'Diz içe çökmemeli — aktif olarak dışa it',
      'Topuklar yerden kalkmamalı',
      'Her hafta 2.5 kg ekle (lineer progresyon)',
    ],
  },

  bench: {
    id: 'bench',
    name: 'Bench Press',
    category: 'chest',
    difficulty: 'Orta',
    animation: 'bench',
    front: {
      f_chest_l: 'primary', f_chest_r: 'primary',
      f_delt_l: 'secondary', f_delt_r: 'secondary',
      f_tri_l: 'secondary', f_tri_r: 'secondary',
      f_core: 'stabilizer',
    },
    back: {},
    legend: [
      { role: 'primary', name: 'Pektoralis Major' },
      { role: 'secondary', name: 'Ön Deltoid' },
      { role: 'secondary', name: 'Triceps' },
    ],
    steps: [
      { t: 'Bench pozisyon', s: 'Sırt düz, ayaklar yerde sabit, hafif bel arkı' },
      { t: 'Tutuş', s: 'Bar orta parmak halka hizasında, bilek düz' },
      { t: 'İndir', s: 'Bar göğüs alt kısmına, dirsekler 45° açıda' },
      { t: 'İt', s: 'Patlayıcı güçle it, kürek kemiklerini bench\'e sabit bas' },
    ],
    tips: [
      'Kürek kemikleri bench\'e basılı kalmalı',
      'Bar tam göğse değmeli — yarım hareket etkisiz',
      'İterken nefes ver',
    ],
  },

  deadlift: {
    id: 'deadlift',
    name: 'Deadlift',
    category: 'back',
    difficulty: 'Zor',
    animation: 'deadlift',
    front: {
      f_quad_l: 'secondary', f_quad_r: 'secondary',
      f_fgarm_l: 'secondary', f_fgarm_r: 'secondary',
      f_core: 'stabilizer', f_oblq_l: 'stabilizer', f_oblq_r: 'stabilizer',
    },
    back: {
      b_lo_bk: 'primary', b_mid_bk: 'primary', b_trap: 'primary', b_erect: 'primary',
      b_glute: 'primary', b_ham_l: 'primary', b_ham_r: 'primary',
      b_lat_l: 'secondary', b_lat_r: 'secondary',
    },
    legend: [
      { role: 'primary', name: 'Lomber / Sırt' },
      { role: 'primary', name: 'Gluteus' },
      { role: 'primary', name: 'Hamstring' },
      { role: 'primary', name: 'Trapezius' },
      { role: 'stabilizer', name: 'Core' },
    ],
    steps: [
      { t: 'Pozisyon', s: 'Bar üst ayağın üzerinde, ayaklar kalça genişliğinde' },
      { t: 'Kavra', s: 'Double overhand veya mixed grip, kollar dikey' },
      { t: 'Göğsü şişir', s: 'Sırt düz, kalça aşağı, nefes al ve kilitle' },
      { t: 'Kaldır', s: 'Kalça ve diz eş zamanlı aç, bar bacağa temas ederek çıkar' },
    ],
    tips: [
      'Sırt asla yuvarlak olmamalı — en kritik nokta',
      'Bar tüm yolda bacağa temas etmeli',
      'Valsalva manövrü şarttır',
    ],
  },

  pullup: {
    id: 'pullup',
    name: 'Pull-up',
    category: 'back',
    difficulty: 'Zor',
    animation: 'pullup',
    front: {
      f_bicep_l: 'secondary', f_bicep_r: 'secondary',
      f_fgarm_l: 'stabilizer', f_fgarm_r: 'stabilizer',
    },
    back: {
      b_lat_l: 'primary', b_lat_r: 'primary', b_mid_bk: 'primary',
      b_delt_l: 'secondary', b_delt_r: 'secondary',
      b_tri_l: 'stabilizer', b_tri_r: 'stabilizer',
    },
    legend: [
      { role: 'primary', name: 'Latissimus Dorsi' },
      { role: 'primary', name: 'Orta Sırt' },
      { role: 'secondary', name: 'Biceps' },
      { role: 'secondary', name: 'Arka Deltoid' },
    ],
    steps: [
      { t: 'Tutuş', s: 'Overhand, omuz genişliğinden geniş, başparmak barın altında' },
      { t: 'Kürek çek', s: 'Kürek kemiklerini önce aşağı-geri çek, omuzları düşür' },
      { t: 'Çek', s: 'Dirsekler aşağı ve geri — çene bar üstüne geçmeli' },
      { t: 'Kontrollü in', s: 'Kollar tamamen uzayacak şekilde 4-5 saniye kontrollü in' },
    ],
    tips: [
      'Çene bar üstüne geçmeli',
      'Lat\'ı hissetmek için "barı kır" düşün',
      'Ağırlık belt ile progresyon yap',
    ],
  },

  ohp: {
    id: 'ohp',
    name: 'Military Press',
    category: 'shoulders',
    difficulty: 'Orta',
    animation: 'ohp',
    front: {
      f_delt_l: 'primary', f_delt_r: 'primary',
      f_tri_l: 'secondary', f_tri_r: 'secondary',
      f_core: 'stabilizer',
    },
    back: {
      b_trap: 'secondary', b_delt_l: 'secondary', b_delt_r: 'secondary',
    },
    legend: [
      { role: 'primary', name: 'Deltoid (ön/yan)' },
      { role: 'secondary', name: 'Triceps' },
      { role: 'secondary', name: 'Trapezius' },
      { role: 'stabilizer', name: 'Core' },
    ],
    steps: [
      { t: 'Başlangıç', s: 'Bar klavikula önünde, bilek düz, dirsekler hafif öne' },
      { t: 'Kilitle', s: 'Core sık, kalça sıkıştır' },
      { t: 'İt', s: 'Bar kulak hizasını geçince kafa öne gel, düz yukarı it' },
      { t: 'İndir', s: 'Kontrollü klavikulaya geri, nefes al' },
    ],
    tips: [
      'Bar kafanın tam üzerinde olmalı — öne yatma',
      'Bel aşırı açılmamalı',
      'Haftalık 1-2 kg artış hedefle',
    ],
  },

  rdl: {
    id: 'rdl',
    name: 'Romanian Deadlift',
    category: 'legs',
    difficulty: 'Orta',
    animation: 'rdl',
    front: {
      f_core: 'stabilizer', f_fgarm_l: 'stabilizer', f_fgarm_r: 'stabilizer',
    },
    back: {
      b_ham_l: 'primary', b_ham_r: 'primary', b_glute: 'primary',
      b_lo_bk: 'secondary', b_erect: 'secondary',
      b_calf_l: 'secondary', b_calf_r: 'secondary',
    },
    legend: [
      { role: 'primary', name: 'Hamstring' },
      { role: 'primary', name: 'Gluteus' },
      { role: 'secondary', name: 'Lomber Sırt' },
      { role: 'stabilizer', name: 'Core' },
    ],
    steps: [
      { t: 'Başlangıç', s: 'Bar belde tutulmuş, dik duruş, dizler hafif bükük' },
      { t: 'Öne eğil', s: 'Kalçayı geri iterek öne eğil, sırt düz' },
      { t: 'Hamstring', s: 'Bar bacak boyunca aşağı süzülür, gerilimi hisset' },
      { t: 'Kalk', s: 'Kalçayı öne iterek dik gel, glute\'u sık' },
    ],
    tips: [
      'Dizleri sabit tut — bacak curl değil',
      'Bar bacağa temas etmeli',
      'Esneklik sınırını aşma, sırtı koru',
    ],
  },

  pushup: {
    id: 'pushup',
    name: 'Şınav',
    category: 'home',
    difficulty: 'Kolay',
    animation: 'pushup',
    front: {
      f_chest_l: 'primary', f_chest_r: 'primary',
      f_tri_l: 'secondary', f_tri_r: 'secondary',
      f_delt_l: 'secondary', f_delt_r: 'secondary',
      f_core: 'stabilizer',
    },
    back: {},
    legend: [
      { role: 'primary', name: 'Pektoralis Major' },
      { role: 'secondary', name: 'Triceps' },
      { role: 'secondary', name: 'Ön Deltoid' },
      { role: 'stabilizer', name: 'Core' },
    ],
    steps: [
      { t: 'Pozisyon', s: 'Eller omuz genişliğinde, vücut düz çizgi, core sıkı' },
      { t: 'İndir', s: 'Göğüs yere yaklaşana dek in, dirsekler 45°' },
      { t: 'İt', s: 'Patlayıcı güçle it, dirsekleri tam uzat' },
      { t: 'Tekrarla', s: 'Kalçanı düşürme veya kaldırma, hat sabit kalsın' },
    ],
    tips: [
      'Kalça sarkmamalı veya yükselmemeli',
      'Boyun nötr — yere bakma',
      'Zorlaşırsa dizden başla',
    ],
  },

  curl: {
    id: 'curl',
    name: 'Barbell Curl',
    category: 'arms',
    difficulty: 'Kolay',
    animation: 'curl',
    front: {
      f_bicep_l: 'primary', f_bicep_r: 'primary',
      f_fgarm_l: 'secondary', f_fgarm_r: 'secondary',
    },
    back: {},
    legend: [
      { role: 'primary', name: 'Biceps' },
      { role: 'secondary', name: 'Önkol' },
    ],
    steps: [
      { t: 'Tutuş', s: 'Bar omuz genişliğinde, avuçlar yukarı (supinasyon)' },
      { t: 'Sabitlen', s: 'Dirsekler vücuda yapışık, sadece ön kol hareket eder' },
      { t: 'Kaldır', s: 'Barı kontrollü yukarı çek, tepe noktada 1-2 sn sık' },
      { t: 'İndir', s: '4 saniyede kontrollü olarak başlangıca dön' },
    ],
    tips: [
      'Sallanarak hız alma — izole çalış',
      'Tam hareket aralığı kullan',
      'Negatif (iniş) fazını yavaşlat',
    ],
  },
}

export const EXERCISE_LIST = Object.values(EXERCISES)
