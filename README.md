# FitKoç 🏋️

Sağlık, beslenme ve fitness takip uygulaması. React + Vite ile geliştirildi.

## Özellikler

- **Onboarding** — Kayıtsız BKİ ve kalori (TDEE) hesaplama. Hedef seçimi: kilo verme / sağlıklı beslenme / kas kazanma / kilo alma. Hedefe göre kişiselleştirilmiş kalori ve makro planı.
- **Ana sayfa** — Günlük kalori halkası, makro takibi, su takibi, öğün listesi, antrenman özeti.
- **Fotoğraf analizi** — Çekilen yemek fotoğrafından Claude AI ile kalori ve makro tespiti. Manuel giriş seçeneği.
- **Antrenman** — Hedefe özel program, egzersiz detayları, animasyonlu çöp adam gösterimi, hangi kasların aktif olduğu, set takibi.
- **AI Koç** — Profil bağlamlı, gerçek Claude API destekli fitness koçu sohbeti.
- **Açık / Koyu tema** — Anında değiştirilebilir.

## Kurulum

```bash
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır.

## Claude API Entegrasyonu

Fotoğraf analizi ve AI koç özellikleri Claude API kullanır. API anahtarınızı bir `.env` dosyasına ekleyin:

```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```

> ⚠️ **Üretim notu:** API anahtarını tarayıcıda doğrudan kullanmak güvenli değildir. Gerçek uygulamada istekleri bir backend proxy üzerinden yapın. `src/lib/claude.js` içindeki `callClaude` fonksiyonu bu proxy'yi çağıracak şekilde düzenlenmelidir. Geliştirme/demo için doğrudan çağrı örneği bırakılmıştır.

## Proje Yapısı

```
src/
├── main.jsx              # Giriş noktası
├── App.jsx              # Router + tema sağlayıcı
├── context/
│   ├── ThemeContext.jsx # Açık/koyu tema
│   └── UserContext.jsx  # Kullanıcı profili, kalori, öğünler
├── screens/
│   ├── Onboarding.jsx
│   ├── Home.jsx
│   ├── Analyze.jsx
│   ├── Workout.jsx
│   └── Coach.jsx
├── components/
│   ├── BottomNav.jsx
│   ├── CalorieRing.jsx
│   ├── MacroBar.jsx
│   ├── MuscleMap.jsx     # SVG kas haritası
│   └── ExerciseFigure.jsx # Animasyonlu hareket gösterimi
├── lib/
│   ├── calc.js          # BKİ, BMR, TDEE, makro hesapları
│   └── claude.js        # Claude API çağrıları
├── data/
│   ├── exercises.js     # Egzersiz veritabanı
│   └── workouts.js      # Hedefe göre programlar
└── styles/
    └── theme.css        # CSS değişkenleri (açık/koyu)
```
# fitko-
