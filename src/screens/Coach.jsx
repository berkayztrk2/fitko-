import { useRef, useState } from 'react'
import { Bot, ArrowUp } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ScreenHeader } from '../components/UI'
import { askCoach } from '../lib/claude'

const QUICK = [
  'Bu hafta hedefim için ne yapmalıyım?',
  'Antrenman öncesi ne yemeliyim?',
  'Protein ihtiyacımı nasıl karşılarım?',
]

export default function Coach() {
  const { profile, derived } = useUser()
  const scrollRef = useRef(null)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: profile
        ? `Merhaba! ${profile.heightCm}cm, ${profile.weightKg}kg, ${profile.age} yaş — "${profile.goalLabel}" hedefin var. Günlük ${derived?.targetCal} kal ve ${derived?.macros.protein}g protein hedefi. Sana nasıl yardımcı olabilirim?`
        : 'Merhaba! Sana nasıl yardımcı olabilirim?',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const profileCtx = profile && derived ? {
    heightCm: profile.heightCm, weightKg: profile.weightKg, age: profile.age,
    gender: profile.gender, goalLabel: profile.goalLabel,
    targetCal: derived.targetCal, macros: derived.macros,
  } : null

  const send = async (text) => {
    const msg = (text ?? input).trim()
    if (!msg || loading) return
    setInput('')
    const newHistory = [...messages, { role: 'user', content: msg }]
    setMessages(newHistory)
    setLoading(true)
    scrollDown()
    try {
      // API geçmişi yalnızca user/assistant rolleri (sistem ayrı gönderilir)
      const apiHistory = newHistory.map((m) => ({ role: m.role, content: m.content }))
      const reply = await askCoach(apiHistory, profileCtx || {})
      setMessages([...newHistory, { role: 'assistant', content: reply }])
    } catch (err) {
      setMessages([...newHistory, {
        role: 'assistant',
        content: 'Bağlantı kurulamadı. API anahtarının ayarlandığından emin ol (README\'ye bak) veya tekrar dene.',
      }])
    } finally {
      setLoading(false)
      scrollDown()
    }
  }

  const scrollDown = () => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
    }, 60)
  }

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <ScreenHeader
        overline="Çevrimiçi"
        title="AI Fitness Koçu"
        right={
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={18} color="var(--accent)" />
          </div>
        }
      />

      {/* Hızlı sorular */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '0 16px 8px' }}>
        {QUICK.map((q, i) => (
          <button key={i} onClick={() => send(q)} style={{
            padding: '6px 14px', borderRadius: 'var(--r-pill)', whiteSpace: 'nowrap',
            background: 'var(--bg2)', color: 'var(--ink2)', border: 'none',
            fontSize: 12, fontWeight: 500, flexShrink: 0,
          }}>{q}</button>
        ))}
      </div>

      {/* Mesajlar */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '8px 16px' }}>
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} />
        ))}
        {loading && (
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 10 }}>
            <Avatar role="assistant" />
            <div style={botBubble}>
              <div style={{ display: 'flex', gap: 4 }}>
                {[0, 1, 2].map((i) => (
                  <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--ink3)', animation: 'pulse 1s infinite', animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Giriş */}
      <div style={{ padding: '8px 16px 16px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface)',
          borderRadius: 'var(--r-pill)', padding: '6px 6px 6px 16px', border: '1.5px solid var(--inp-border)',
        }}>
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Bir şey sor..."
            style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 13, color: 'var(--ink)', outline: 'none' }} />
          <button onClick={() => send()} aria-label="Gönder" style={{
            width: 34, height: 34, borderRadius: '50%', background: 'var(--invert)',
            border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <ArrowUp size={16} color="var(--invert-fg)" />
          </button>
        </div>
      </div>
    </div>
  )
}

function MessageBubble({ role, content }) {
  const isUser = role === 'user'
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 10,
      flexDirection: isUser ? 'row-reverse' : 'row',
    }}>
      <Avatar role={role} />
      <div style={isUser ? userBubble : botBubble}>{content}</div>
    </div>
  )
}

function Avatar({ role }) {
  const isUser = role === 'user'
  return (
    <div style={{
      width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: '1px solid var(--border)', fontSize: 12, fontWeight: 500,
      background: isUser ? 'var(--bg2)' : 'var(--accent-soft)',
      color: isUser ? 'var(--ink2)' : 'var(--accent)',
    }}>
      {isUser ? 'S' : <Bot size={14} />}
    </div>
  )
}

const botBubble = {
  background: 'var(--surface)', borderRadius: '6px 16px 16px 16px',
  padding: '11px 14px', fontSize: 13, lineHeight: 1.55, color: 'var(--ink)',
  maxWidth: '82%', border: '1px solid var(--border)', whiteSpace: 'pre-wrap',
}
const userBubble = {
  background: 'var(--accent)', borderRadius: '16px 16px 6px 16px',
  padding: '11px 14px', fontSize: 13, lineHeight: 1.55, color: '#fff',
  maxWidth: '82%', whiteSpace: 'pre-wrap',
}
