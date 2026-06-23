import { useRef, useState } from 'react'
import { Camera, Plus, Leaf, RefreshCw, AlertCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { ScreenHeader, Card, SectionLabel, Button } from '../components/UI'
import { analyzeFoodPhoto } from '../lib/claude'

export default function Analyze() {
  const { addMeal, derived, consumed } = useUser()
  const fileRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [status, setStatus] = useState('idle') // idle | loading | done | error
  const [result, setResult] = useState(null)
  const [errMsg, setErrMsg] = useState('')

  const [manual, setManual] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '' })

  const onPick = () => fileRef.current?.click()

  const onFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = async (ev) => {
      const dataUrl = ev.target.result
      setPreview(dataUrl)
      setStatus('loading')
      setResult(null)
      try {
        const base64 = dataUrl.split(',')[1]
        const data = await analyzeFoodPhoto(base64, file.type || 'image/jpeg')
        setResult(data)
        setStatus('done')
      } catch (err) {
        setErrMsg(err.message || 'Analiz başarısız.')
        setStatus('error')
      }
    }
    reader.readAsDataURL(file)
  }

  const addAnalyzed = () => {
    if (!result) return
    addMeal({
      name: result.foods?.join(', ') || 'Yemek',
      calories: result.calories || 0,
      protein: result.protein_g || 0,
      carbs: result.carbs_g || 0,
      fat: result.fat_g || 0,
    })
    setPreview(null); setResult(null); setStatus('idle')
  }

  const addManualMeal = () => {
    if (!manual.name || !manual.calories) return
    addMeal({
      name: manual.name,
      calories: +manual.calories || 0,
      protein: +manual.protein || 0,
      carbs: +manual.carbs || 0,
      fat: +manual.fat || 0,
    })
    setManual({ name: '', calories: '', protein: '', carbs: '', fat: '' })
  }

  const remaining = derived ? Math.max(0, derived.targetCal - consumed.calories) : 0

  return (
    <div className="fade-in">
      <ScreenHeader overline="Yapay zeka" title="Öğün analizi" />

      <div style={{ padding: '0 16px' }}>
        {/* Foto seçici / önizleme */}
        {!preview ? (
          <div onClick={onPick} style={{
            border: '1.5px dashed var(--inp-border)', borderRadius: 'var(--r-lg)',
            padding: '40px 16px', textAlign: 'center', cursor: 'pointer',
            background: 'var(--surface)', marginBottom: 12,
          }}>
            <Camera size={38} color="var(--ink3)" style={{ marginBottom: 10 }} />
            <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)', marginBottom: 4 }}>
              Fotoğraf çek veya seç
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink3)' }}>
              Claude AI yemeği tanır, kaloriyi hesaplar
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: 12 }}>
            <img src={preview} alt="öğün" style={{
              width: '100%', height: 180, objectFit: 'cover', borderRadius: 'var(--r-lg)',
            }} />
          </div>
        )}
        <input ref={fileRef} type="file" accept="image/*" capture="environment"
          style={{ display: 'none' }} onChange={onFile} />

        {/* Yükleniyor */}
        {status === 'loading' && (
          <Card style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 5, justifyContent: 'center', marginBottom: 8 }}>
              {[0, 1, 2].map((i) => (
                <span key={i} style={{
                  width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)',
                  animation: 'pulse 1s infinite', animationDelay: `${i * 0.15}s`,
                }} />
              ))}
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink3)' }}>Yapay zeka analiz ediyor...</div>
          </Card>
        )}

        {/* Hata */}
        {status === 'error' && (
          <Card style={{ borderColor: 'var(--red)' }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <AlertCircle size={18} color="var(--red)" style={{ flexShrink: 0, marginTop: 1 }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink)', marginBottom: 4 }}>Analiz yapılamadı</div>
                <div style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.5 }}>{errMsg}</div>
                <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 6 }}>Aşağıdan manuel giriş yapabilirsin.</div>
              </div>
            </div>
          </Card>
        )}

        {/* Sonuç */}
        {status === 'done' && result && (
          <Card>
            <SectionLabel>Tespit edilenler</SectionLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
              {(result.foods || []).map((f, i) => (
                <span key={i} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  background: 'var(--accent-soft)', color: 'var(--accent)',
                  padding: '4px 10px', borderRadius: 'var(--r-pill)', fontSize: 11, fontWeight: 500,
                }}>
                  <Leaf size={11} /> {f}
                </span>
              ))}
            </div>
            <div style={{ background: 'var(--surface2)', borderRadius: 'var(--r-md)', padding: '12px 14px', marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: 'var(--ink2)' }}>Toplam kalori</span>
                <span style={{ fontSize: 22, fontWeight: 500, color: 'var(--accent)' }}>{result.calories || 0} kal</span>
              </div>
              <div style={{ display: 'flex', gap: 14, fontSize: 12 }}>
                <span style={{ color: 'var(--blue)', fontWeight: 500 }}>P: {result.protein_g || 0}g</span>
                <span style={{ color: 'var(--amber)', fontWeight: 500 }}>K: {result.carbs_g || 0}g</span>
                <span style={{ color: 'var(--red)', fontWeight: 500 }}>Y: {result.fat_g || 0}g</span>
              </div>
            </div>
            {result.note && (
              <div style={{ fontSize: 12, color: 'var(--ink2)', lineHeight: 1.55, marginBottom: 12 }}>{result.note}</div>
            )}
            <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 500, marginBottom: 12 }}>
              Eklenirse günlük hedefine {Math.max(0, remaining - (result.calories || 0)).toLocaleString('tr-TR')} kal kalır.
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="accent" style={{ flex: 2 }} onClick={addAnalyzed}>
                <Plus size={14} /> Öğüne ekle
              </Button>
              <Button variant="ghost" style={{ flex: 1, width: 'auto' }} onClick={onPick}>
                <RefreshCw size={14} /> Yeniden
              </Button>
            </div>
          </Card>
        )}

        {/* Manuel giriş */}
        <Card>
          <SectionLabel>Manuel giriş</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
            <div>
              <div style={inpLabel}>Yemek adı</div>
              <input style={inpStyle} type="text" placeholder="Tavuk pilav..."
                value={manual.name} onChange={(e) => setManual({ ...manual, name: e.target.value })} />
            </div>
            <div>
              <div style={inpLabel}>Kalori</div>
              <input style={inpStyle} type="number" placeholder="450"
                value={manual.calories} onChange={(e) => setManual({ ...manual, calories: e.target.value })} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
            <div>
              <div style={inpLabel}>Protein</div>
              <input style={inpStyle} type="number" placeholder="30"
                value={manual.protein} onChange={(e) => setManual({ ...manual, protein: e.target.value })} />
            </div>
            <div>
              <div style={inpLabel}>Karb.</div>
              <input style={inpStyle} type="number" placeholder="60"
                value={manual.carbs} onChange={(e) => setManual({ ...manual, carbs: e.target.value })} />
            </div>
            <div>
              <div style={inpLabel}>Yağ</div>
              <input style={inpStyle} type="number" placeholder="15"
                value={manual.fat} onChange={(e) => setManual({ ...manual, fat: e.target.value })} />
            </div>
          </div>
          <Button variant="accent" onClick={addManualMeal}>
            <Plus size={14} /> Ekle
          </Button>
        </Card>
      </div>
    </div>
  )
}

const inpLabel = { fontSize: 11, color: 'var(--ink3)', marginBottom: 5 }
const inpStyle = {
  width: '100%', padding: '10px 12px', border: '1.5px solid var(--inp-border)',
  borderRadius: 'var(--r-md)', background: 'var(--inp-bg)', color: 'var(--ink)',
  fontSize: 14, outline: 'none',
}
