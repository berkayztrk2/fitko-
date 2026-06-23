// Claude API entegrasyonu
//
// ⚠️ ÜRETİM NOTU:
// Tarayıcıdan doğrudan Anthropic API çağrısı yapmak API anahtarınızı açığa çıkarır
// ve güvenli DEĞİLDİR. Gerçek uygulamada bu fonksiyon kendi backend proxy'nizi
// çağırmalıdır (ör. /api/claude). Backend, API anahtarını sunucu tarafında saklayıp
// Anthropic'e isteği iletmelidir.
//
// Geliştirme/demo amaçlı doğrudan çağrı örneği aşağıda bırakılmıştır.

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-6'

function getApiKey() {
  return import.meta.env.VITE_ANTHROPIC_API_KEY || ''
}

// Genel mesaj çağrısı
export async function callClaude(messages, { maxTokens = 1000, system } = {}) {
  const apiKey = getApiKey()
  if (!apiKey) {
    throw new Error(
      'API anahtarı bulunamadı. .env dosyasına VITE_ANTHROPIC_API_KEY ekleyin ' +
      'veya istekleri bir backend proxy üzerinden yapın.'
    )
  }

  const body = {
    model: MODEL,
    max_tokens: maxTokens,
    messages,
  }
  if (system) body.system = system

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      // Tarayıcıdan çağrı için gereklidir (yalnızca demo/geliştirme):
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`API hatası (${res.status}): ${text}`)
  }

  const data = await res.json()
  return (data.content || []).map((c) => c.text || '').join('')
}

// Yemek fotoğrafı analizi
export async function analyzeFoodPhoto(base64Data, mediaType = 'image/jpeg') {
  const prompt =
    'Bu yemek fotoğrafını analiz et. YALNIZCA aşağıdaki formatta geçerli JSON döndür, ' +
    'başka hiçbir metin yazma:\n' +
    '{"foods":["yemek1","yemek2"],"calories":sayı,"protein_g":sayı,"carbs_g":sayı,' +
    '"fat_g":sayı,"note":"kısa Türkçe beslenme notu"}\n' +
    'Eğer görüntüde yemek yoksa calories değerini 0 yap.'

  const messages = [
    {
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: mediaType, data: base64Data } },
        { type: 'text', text: prompt },
      ],
    },
  ]

  const raw = await callClaude(messages, { maxTokens: 800 })
  const clean = raw.replace(/```json|```/g, '').trim()
  try {
    return JSON.parse(clean)
  } catch {
    throw new Error('Analiz sonucu okunamadı. Lütfen tekrar deneyin.')
  }
}

// AI Koç sohbeti — profil bağlamı sistem mesajında
export async function askCoach(history, profile) {
  const system =
    'Sen bir AI fitness ve beslenme koçusun. Kullanıcı bilgileri: ' +
    `${profile.heightCm}cm boy, ${profile.weightKg}kg kilo, ${profile.age} yaş, ` +
    `cinsiyet ${profile.gender === 'female' ? 'kadın' : 'erkek'}, ` +
    `hedef "${profile.goalLabel}", günlük kalori hedefi ${profile.targetCal} kal, ` +
    `protein hedefi ${profile.macros.protein}g. ` +
    'Türkçe, kısa, samimi ve motive edici cevaplar ver. Beslenme ve egzersiz ' +
    'konusunda bilimsel ama anlaşılır öneriler sun. Tıbbi tanı koyma; ciddi ' +
    'durumlarda bir uzmana yönlendir.'

  return callClaude(history, { maxTokens: 700, system })
}
