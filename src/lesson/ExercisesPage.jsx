import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Headphones, ListOrdered, PenLine, Shuffle, MessageCircleQuestion, Layers, Image as ImageIcon, RotateCcw,
  ArrowLeft, ArrowRight, Check, X, Volume2, Pause, Trophy,
} from 'lucide-react'
import { Navbar, Footer } from '../components/Shell.jsx'
import { LESSON, CUES, DICTATION, ORDER, CLOZE, MATCH, QUIZ, PICTURES } from './ep38.js'
import { useAudio } from './useClip.js'

const KEY = 'italianando-ep38-errori'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* private mode */ } }

const shuffle = (arr, seed = 7) => {
  const a = [...arr]
  let s = seed
  for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z' ]/g, '').trim()

const EXERCISES = [
  { id: 'scrivi', title: 'Ascolta e scrivi', it: 'Ascolta la frase e scrivi la parola che manca.', icon: Headphones, n: DICTATION.length },
  { id: 'ordine', title: 'Rimetti in ordine', it: 'Metti le parole nell’ordine giusto.', icon: ListOrdered, n: ORDER.length },
  { id: 'completa', title: 'Completa il dialogo', it: 'Scegli la parola giusta per ogni spazio.', icon: PenLine, n: CLOZE.bank.length },
  { id: 'abbina', title: 'Abbina le espressioni', it: 'Collega ogni espressione al suo significato.', icon: Shuffle, n: MATCH.length },
  { id: 'rispondi', title: 'Ascolta e rispondi', it: 'Ascolta un pezzo dell’episodio e rispondi.', icon: MessageCircleQuestion, n: QUIZ.length },
  { id: 'flashcard', title: 'Flashcard', it: 'Gira la carta: parola, foto e significato.', icon: Layers, n: PICTURES.length },
  { id: 'immagine', title: 'Parola e immagine', it: 'Trova la foto giusta per ogni parola.', icon: ImageIcon, n: PICTURES.length },
  { id: 'errori', title: 'Ripassa gli errori', it: 'Rifai solo le domande che hai sbagliato.', icon: RotateCcw },
]

export default function ExercisesPage() {
  const audio = useAudio(LESSON.audio)
  const [open, setOpen] = useState(null)
  const [errors, setErrors] = useState(load)
  const [scores, setScores] = useState({})

  useEffect(() => { document.title = `Esercizi: episodio ${LESSON.number} | italianando` }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [open])

  const addError = (e) => setErrors((prev) => { const next = [...prev.filter((x) => x.id !== e.id), e]; save(next); return next })
  const clearError = (id) => setErrors((prev) => { const next = prev.filter((x) => x.id !== id); save(next); return next })
  const done = (id, score) => setScores((s) => ({ ...s, [id]: score }))
  const playCue = (ci, key) => { const list = Array.isArray(ci) ? ci : [ci]; audio.clip(CUES[list[0]][0], CUES[list[list.length - 1]][1], key) }
  const ctx = { audio, playCue, addError, clearError, done }

  const ex = EXERCISES.find((e) => e.id === open)

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar overHero={false} />
      <main className="pt-32 sm:pt-36 pb-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          {!ex ? (
            <>
              <Link to={`/lezione/${LESSON.number}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"><ArrowLeft className="h-4 w-4" />Torna alla lezione</Link>
              <p className="mt-6 eyebrow text-primary flex items-center gap-3"><span className="h-px w-8 bg-primary/50" />Esercizi · Episodio {LESSON.number}</p>
              <h1 className="mt-3 font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.02]">Mettiti alla prova, <span className="font-serif italic font-normal text-primary">piano piano.</span></h1>
              <p className="mt-4 max-w-2xl text-muted text-lg">Tutti gli esercizi usano le frasi e le parole di “{LESSON.subtitle}”. Scegli da dove vuoi iniziare.</p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {EXERCISES.map((e, i) => {
                  const count = e.id === 'errori' ? errors.length : e.n
                  const sc = scores[e.id]
                  return (
                    <button key={e.id} onClick={() => setOpen(e.id)}
                      className="group text-left flex flex-col rounded-[1.5rem] border border-divider bg-surface p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white hover:shadow-xl hover:shadow-primary/20">
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-light text-primary group-hover:bg-accent group-hover:text-ink transition"><e.icon className="h-5 w-5" /></span>
                        <span className="font-mono text-xs text-muted group-hover:text-white/70">0{i + 1}</span>
                      </div>
                      <h2 className="mt-5 font-display font-bold text-lg">{e.title}</h2>
                      <p className="mt-1 text-sm text-muted group-hover:text-white/80 flex-1">{e.it}</p>
                      <p className="mt-4 text-xs font-semibold text-primary group-hover:text-accent">
                        {sc ? `Fatto: ${sc}` : e.id === 'errori' ? (count ? `${count} da ripassare` : 'Nessun errore, per ora') : `${count} ${e.id === 'flashcard' ? 'carte' : 'domande'}`}
                      </p>
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <>
              <button onClick={() => { audio.ref.current?.pause(); setOpen(null) }} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all"><ArrowLeft className="h-4 w-4" />Tutti gli esercizi</button>
              <div className="mt-6 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white"><ex.icon className="h-5 w-5" /></span>
                <div>
                  <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">{ex.title}</h1>
                  <p className="text-muted">{ex.it}</p>
                </div>
              </div>
              <div className="mt-8">
                {open === 'scrivi' && <Dictation {...ctx} />}
                {open === 'ordine' && <Order {...ctx} />}
                {open === 'completa' && <Cloze {...ctx} />}
                {open === 'abbina' && <Match {...ctx} />}
                {open === 'rispondi' && <Quiz {...ctx} />}
                {open === 'flashcard' && <Flashcards />}
                {open === 'immagine' && <PicMatch {...ctx} />}
                {open === 'errori' && <Review errors={errors} {...ctx} />}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

/* ---------- shared bits ---------- */
function Card({ children, className = '' }) {
  return <div className={`rounded-[1.75rem] border border-divider bg-surface p-6 sm:p-8 shadow-sm ${className}`}>{children}</div>
}
function Progress({ i, n }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="h-2 flex-1 rounded-full bg-divider overflow-hidden"><div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${(i / n) * 100}%` }} /></div>
      <span className="font-mono text-xs text-muted">{Math.min(i + 1, n)}/{n}</span>
    </div>
  )
}
function PlayBtn({ on, onClick, label = 'Ascolta la frase' }) {
  return (
    <button onClick={onClick} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition ${on ? 'bg-primary text-white' : 'bg-primary-light text-primary hover:bg-primary hover:text-white'}`}>
      {on ? <Pause className="h-4 w-4" fill="currentColor" /> : <Volume2 className="h-5 w-5" />}{label}
    </button>
  )
}
function Feedback({ ok, right }) {
  return (
    <div className={`mt-5 flex items-start gap-3 rounded-2xl px-4 py-3 ${ok ? 'bg-leaf/10 text-leaf' : 'bg-red-50 text-red-700'}`}>
      {ok ? <Check className="h-5 w-5 mt-0.5 shrink-0" /> : <X className="h-5 w-5 mt-0.5 shrink-0" />}
      <p className="font-medium">{ok ? 'Perfetto!' : <>Quasi! La risposta giusta è: <span className="font-bold">{right}</span></>}</p>
    </div>
  )
}
function NextBtn({ onClick, last }) {
  return (
    <button onClick={onClick} className="magnetic-btn mt-6 inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-3 font-semibold">
      {last ? 'Vedi il risultato' : 'Avanti'} <ArrowRight className="h-4 w-4" />
    </button>
  )
}
function Result({ score, n, onRetry }) {
  return (
    <Card className="text-center">
      <Trophy className="mx-auto h-12 w-12 text-accent-dark" />
      <p className="mt-4 font-display font-extrabold text-5xl">{score}/{n}</p>
      <p className="mt-2 text-muted">{score === n ? 'Bravissimo! Tutto giusto.' : score >= n * 0.7 ? 'Molto bene! Ripassa gli errori per arrivare a 10.' : 'Continua così: rifallo dopo aver riascoltato l’episodio.'}</p>
      <button onClick={onRetry} className="mt-6 inline-flex items-center gap-2 rounded-full border border-divider px-5 py-2.5 font-semibold hover:border-primary transition"><RotateCcw className="h-4 w-4" />Ricomincia</button>
    </Card>
  )
}
function useRun(n, id, done) {
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(null)
  const answer = (ok) => { setAnswered(ok); if (ok) setScore((s) => s + 1) }
  const next = () => { setAnswered(null); if (i + 1 >= n) done(id, `${score}/${n}`); setI((v) => v + 1) }
  const reset = () => { setI(0); setScore(0); setAnswered(null) }
  return { i, score, answered, answer, next, reset, finished: i >= n }
}

/* ---------- 1. Ascolta e scrivi ---------- */
function Dictation({ audio, playCue, addError, clearError, done, items = DICTATION, tag = 'scrivi' }) {
  const run = useRun(items.length, tag, done)
  const [val, setVal] = useState('')
  if (run.finished) return <Result score={run.score} n={items.length} onRetry={run.reset} />
  const q = items[run.i]
  const id = `scrivi-${q.cue}-${q.answer}`
  const check = (e) => {
    e.preventDefault()
    if (run.answered !== null || !val.trim()) return
    const ok = norm(val) === norm(q.answer)
    run.answer(ok)
    ok ? clearError(id) : addError({ id, kind: 'scrivi', q })
  }
  const parts = q.text.split('___')
  return (
    <Card>
      <Progress i={run.i} n={items.length} />
      <PlayBtn on={audio.clipKey === id} onClick={() => playCue(q.cue, id)} />
      <form onSubmit={check} className="mt-6">
        <p className="text-xl sm:text-2xl leading-relaxed">
          {parts[0]}
          <input autoFocus value={val} onChange={(e) => setVal(e.target.value)} disabled={run.answered !== null} aria-label="Parola mancante"
            className="mx-1 w-40 border-b-2 border-primary bg-transparent px-1 text-center font-semibold text-primary focus:outline-none" />
          {parts[1]}
        </p>
        {run.answered === null && <button className="magnetic-btn mt-6 rounded-full bg-primary text-white px-6 py-3 font-semibold">Controlla</button>}
      </form>
      {run.answered !== null && <><Feedback ok={run.answered} right={q.answer} /><NextBtn last={run.i + 1 === items.length} onClick={() => { setVal(''); run.next() }} /></>}
    </Card>
  )
}

/* ---------- 2. Rimetti in ordine ---------- */
function Order({ audio, playCue, addError, clearError, done, items = ORDER, tag = 'ordine' }) {
  const run = useRun(items.length, tag, done)
  const q = items[Math.min(run.i, items.length - 1)]
  const words = useMemo(() => q.sentence.split(' '), [q])
  const pool0 = useMemo(() => shuffle(words.map((w, k) => ({ w, k })), run.i + 3), [words, run.i])
  const [picked, setPicked] = useState([])
  if (run.finished) return <Result score={run.score} n={items.length} onRetry={() => { setPicked([]); run.reset() }} />
  const id = `ordine-${q.cue}`
  const pool = pool0.filter((t) => !picked.includes(t))
  const pick = (t) => { if (run.answered !== null) return; const next = [...picked, t]; setPicked(next)
    if (next.length === words.length) { const ok = next.map((x) => x.w).join(' ') === q.sentence; run.answer(ok); ok ? clearError(id) : addError({ id, kind: 'ordine', q }) } }
  return (
    <Card>
      <Progress i={run.i} n={items.length} />
      <PlayBtn on={audio.clipKey === id} onClick={() => playCue(q.cue, id)} label="Aiuto: ascolta" />
      <div className="mt-6 min-h-[4.5rem] rounded-2xl border-2 border-dashed border-primary/30 bg-background p-3 flex flex-wrap gap-2">
        {picked.map((t, k) => (
          <button key={k} disabled={run.answered !== null} onClick={() => setPicked(picked.filter((x) => x !== t))}
            className="rounded-xl bg-primary text-white px-3 py-2 font-medium">{t.w}</button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {pool.map((t) => <button key={t.k} onClick={() => pick(t)} className="rounded-xl border border-divider bg-white px-3 py-2 font-medium hover:border-primary transition">{t.w}</button>)}
      </div>
      {run.answered !== null && <><Feedback ok={run.answered} right={q.sentence} /><NextBtn last={run.i + 1 === items.length} onClick={() => { setPicked([]); run.next() }} /></>}
    </Card>
  )
}

/* ---------- 3. Completa il dialogo ---------- */
function Cloze({ addError, clearError, done }) {
  const [fill, setFill] = useState({})
  const [sel, setSel] = useState(null)
  const [checked, setChecked] = useState(false)
  const bank = useMemo(() => shuffle(CLOZE.bank.map((w, k) => ({ w, k })), 11), [])
  const used = Object.values(fill)
  const total = CLOZE.bank.length
  const score = Object.entries(fill).filter(([g, w]) => Number(g) === w).length
  const check = () => {
    setChecked(true); done('completa', `${score}/${total}`)
    CLOZE.bank.forEach((w, g) => { const id = `completa-${g}`; fill[g] === g ? clearError(id) : addError({ id, kind: 'completa', q: { gap: g, word: w } }) })
  }
  return (
    <Card>
      {/* word choices at the top, above the dialogue */}
      <div className="sticky top-24 z-10 -mx-2 mb-6 rounded-2xl bg-surface/95 p-2 backdrop-blur">
        <p className="eyebrow text-muted mb-2">Scegli una parola, poi tocca lo spazio</p>
        <div className="flex flex-wrap gap-2">
          {bank.map(({ w, k }) => (
            <button key={k} disabled={used.includes(k) || checked} onClick={() => setSel(k)}
              className={`rounded-xl px-3 py-2 font-medium transition ${used.includes(k) ? 'opacity-30 line-through' : sel === k ? 'bg-primary text-white' : 'border border-divider bg-white hover:border-primary'}`}>{w}</button>
          ))}
        </div>
      </div>
      <div className="space-y-3 text-lg sm:text-xl leading-loose">
        {CLOZE.lines.map((parts, li) => (
          <p key={li}>
            {parts.map((p, k) => typeof p === 'string' ? <span key={k}>{p}</span> : (
              <button key={k} disabled={checked}
                onClick={() => { if (fill[p] !== undefined) { const f = { ...fill }; delete f[p]; setFill(f) } else if (sel !== null) { setFill({ ...fill, [p]: sel }); setSel(null) } }}
                className={`mx-1 inline-block min-w-[7rem] rounded-lg border-b-2 px-2 font-semibold ${checked ? (fill[p] === p ? 'border-leaf text-leaf bg-leaf/10' : 'border-red-500 text-red-600 bg-red-50') : 'border-primary text-primary bg-primary-light/40'}`}>
                {fill[p] !== undefined ? CLOZE.bank[fill[p]] : ' '}{checked && fill[p] !== p && <span className="ml-2 text-leaf">→ {CLOZE.bank[p]}</span>}
              </button>
            ))}
          </p>
        ))}
      </div>
      {!checked
        ? <button onClick={check} disabled={used.length < total} className="magnetic-btn mt-8 rounded-full bg-primary text-white px-6 py-3 font-semibold disabled:opacity-40">Controlla</button>
        : <><p className="mt-8 font-display font-bold text-2xl">{score}/{total}</p><button onClick={() => { setFill({}); setChecked(false) }} className="mt-4 inline-flex items-center gap-2 rounded-full border border-divider px-5 py-2.5 font-semibold hover:border-primary"><RotateCcw className="h-4 w-4" />Ricomincia</button></>}
    </Card>
  )
}

/* ---------- 4. Abbina le espressioni (no audio) ---------- */
function Match({ addError, clearError, done }) {
  const right = useMemo(() => shuffle(MATCH.map((m, k) => ({ t: m[1], k })), 5), [])
  const [left, setLeft] = useState(null)
  const [pairs, setPairs] = useState({})
  const [wrong, setWrong] = useState(null)
  const [mist, setMist] = useState(0)
  const n = MATCH.length
  const finished = Object.keys(pairs).length === n
  useEffect(() => { if (finished) done('abbina', `${n - Math.min(mist, n)}/${n}`) }, [finished]) // eslint-disable-line
  const tryPair = (rk) => {
    if (left === null || pairs[left] !== undefined) return
    const id = `abbina-${left}`
    if (rk === left) { setPairs({ ...pairs, [left]: rk }); setLeft(null); clearError(id) }
    else { setWrong(rk); setMist((m) => m + 1); addError({ id, kind: 'abbina', q: { k: left } }); setTimeout(() => setWrong(null), 600) }
  }
  return (
    <Card>
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <div className="space-y-3">
          {MATCH.map((m, k) => (
            <button key={k} onClick={() => pairs[k] === undefined && setLeft(k)}
              className={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${pairs[k] !== undefined ? 'bg-leaf/10 text-leaf' : left === k ? 'bg-primary text-white' : 'border border-divider bg-white hover:border-primary'}`}>{m[0]}</button>
          ))}
        </div>
        <div className="space-y-3">
          {right.map(({ t, k }) => {
            const doneR = Object.values(pairs).includes(k)
            return (
              <button key={k} onClick={() => !doneR && tryPair(k)}
                className={`w-full rounded-xl px-4 py-3 text-left transition ${doneR ? 'bg-leaf/10 text-leaf' : wrong === k ? 'bg-red-50 text-red-700 border border-red-300' : 'border border-divider bg-white hover:border-primary'}`}>{t}</button>
            )
          })}
        </div>
      </div>
      {finished && <p className="mt-8 font-display font-bold text-2xl">Fatto! {mist === 0 ? 'Nessun errore.' : `${mist} ${mist === 1 ? 'errore' : 'errori'}.`}</p>}
    </Card>
  )
}

/* ---------- 5. Ascolta e rispondi ---------- */
function Quiz({ audio, playCue, addError, clearError, done, items = QUIZ, tag = 'rispondi' }) {
  const run = useRun(items.length, tag, done)
  const [choice, setChoice] = useState(null)
  if (run.finished) return <Result score={run.score} n={items.length} onRetry={run.reset} />
  const q = items[run.i]
  const id = `rispondi-${q.q}`
  const pick = (k) => { if (run.answered !== null) return; setChoice(k); const ok = k === q.a; run.answer(ok); ok ? clearError(id) : addError({ id, kind: 'rispondi', q }) }
  return (
    <Card>
      <Progress i={run.i} n={items.length} />
      <PlayBtn on={audio.clipKey === id} onClick={() => playCue(q.cue, id)} label="Ascolta il pezzo" />
      <h3 className="mt-6 font-display font-bold text-xl sm:text-2xl">{q.q}</h3>
      <div className="mt-5 space-y-3">
        {q.options.map((o, k) => (
          <button key={k} onClick={() => pick(k)}
            className={`w-full rounded-xl px-5 py-4 text-left font-medium transition ${run.answered === null ? 'border border-divider bg-white hover:border-primary' : k === q.a ? 'bg-leaf/10 text-leaf border border-leaf/40' : k === choice ? 'bg-red-50 text-red-700 border border-red-300' : 'border border-divider bg-white opacity-60'}`}>{o}</button>
        ))}
      </div>
      {run.answered !== null && <NextBtn last={run.i + 1 === items.length} onClick={() => { setChoice(null); run.next() }} />}
    </Card>
  )
}

/* ---------- 6. Flashcard ---------- */
function Flashcards() {
  const [i, setI] = useState(0)
  const [flip, setFlip] = useState(false)
  const c = PICTURES[i]
  const go = (d) => { setFlip(false); setI((v) => (v + d + PICTURES.length) % PICTURES.length) }
  return (
    <div className="max-w-md mx-auto">
      <p className="text-center font-mono text-xs text-muted mb-4">{i + 1}/{PICTURES.length} · tocca la carta per girarla</p>
      <button onClick={() => setFlip(!flip)} className="flashcard relative block w-full aspect-[3/4] [perspective:1200px]" aria-label="Gira la carta">
        <div className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${flip ? '[transform:rotateY(180deg)]' : ''}`}>
          <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-deep shadow-xl [backface-visibility:hidden]">
            <img src={c.img} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep via-deep/70 to-transparent p-6 pt-16 text-left">
              <p className="font-display font-extrabold text-3xl text-white">{c.word}</p>
            </div>
          </div>
          <div className="absolute inset-0 flex flex-col justify-center rounded-[1.75rem] bg-primary p-8 text-left text-white shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="font-display font-extrabold text-3xl">{c.word}</p>
            <p className="mt-4 font-serif italic text-2xl text-accent">{c.def}</p>
            <p className="mt-6 text-white/75"><span className="font-semibold text-white">EN:</span> {c.en}</p>
          </div>
        </div>
      </button>
      <p className="mt-2 text-center text-[11px] text-muted">Foto: {c.credit} (Wikimedia Commons)</p>
      <div className="mt-5 flex justify-center gap-3">
        <button onClick={() => go(-1)} className="flex h-12 w-12 items-center justify-center rounded-full border border-divider bg-surface hover:border-primary" aria-label="Carta precedente"><ArrowLeft className="h-5 w-5" /></button>
        <button onClick={() => go(1)} className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white" aria-label="Carta successiva"><ArrowRight className="h-5 w-5" /></button>
      </div>
    </div>
  )
}

/* ---------- 7. Parola e immagine: pictures together, words together ---------- */
function PicMatch({ addError, clearError, done }) {
  const pics = useMemo(() => shuffle(PICTURES.map((p, k) => ({ ...p, k })), 3), [])
  const words = useMemo(() => shuffle(PICTURES.map((p, k) => ({ w: p.word, k })), 9), [])
  const [word, setWord] = useState(null)
  const [found, setFound] = useState([])
  const [wrong, setWrong] = useState(null)
  const [mist, setMist] = useState(0)
  const n = PICTURES.length
  useEffect(() => { if (found.length === n) done('immagine', `${Math.max(0, n - mist)}/${n}`) }, [found.length]) // eslint-disable-line
  const tryPic = (k) => {
    if (word === null || found.includes(k)) return
    const id = `immagine-${word}`
    if (k === word) { setFound([...found, k]); setWord(null); clearError(id) }
    else { setWrong(k); setMist((m) => m + 1); addError({ id, kind: 'immagine', q: { k: word } }); setTimeout(() => setWrong(null), 600) }
  }
  return (
    <Card>
      <p className="eyebrow text-muted mb-3">1 · Scegli una parola</p>
      <div className="flex flex-wrap gap-2">
        {words.map(({ w, k }) => (
          <button key={k} disabled={found.includes(k)} onClick={() => setWord(k)}
            className={`rounded-xl px-4 py-2.5 font-semibold transition ${found.includes(k) ? 'bg-leaf/10 text-leaf' : word === k ? 'bg-primary text-white' : 'border border-divider bg-white hover:border-primary'}`}>{w}</button>
        ))}
      </div>
      <p className="eyebrow text-muted mt-8 mb-3">2 · Tocca la foto giusta</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {pics.map((p) => (
          <button key={p.k} onClick={() => tryPic(p.k)}
            className={`relative aspect-square overflow-hidden rounded-2xl transition ${found.includes(p.k) ? 'ring-4 ring-leaf' : wrong === p.k ? 'ring-4 ring-red-400' : 'hover:ring-4 hover:ring-primary/40'}`}>
            <img src={p.img} alt={found.includes(p.k) ? p.word : 'Foto da abbinare'} className="h-full w-full object-cover" loading="lazy" />
            {found.includes(p.k) && <span className="absolute inset-x-0 bottom-0 bg-leaf/90 py-1 text-center text-sm font-semibold text-white">{p.word}</span>}
          </button>
        ))}
      </div>
      {found.length === n && <p className="mt-8 font-display font-bold text-2xl">Fatto! {mist === 0 ? 'Nessun errore.' : `${mist} ${mist === 1 ? 'errore' : 'errori'}.`}</p>}
    </Card>
  )
}

/* ---------- 8. Ripassa gli errori ---------- */
function Review({ errors, ...ctx }) {
  const [snap] = useState(errors)
  if (!snap.length) return <Card className="text-center"><Check className="mx-auto h-10 w-10 text-leaf" /><p className="mt-3 font-display font-bold text-2xl">Niente da ripassare!</p><p className="mt-1 text-muted">Quando sbagli una domanda negli altri esercizi, la ritrovi qui.</p></Card>
  const dict = snap.filter((e) => e.kind === 'scrivi').map((e) => e.q)
  const ord = snap.filter((e) => e.kind === 'ordine').map((e) => e.q)
  const quiz = snap.filter((e) => e.kind === 'rispondi').map((e) => e.q)
  const vocab = snap.filter((e) => ['completa', 'abbina', 'immagine'].includes(e.kind))
  return (
    <div className="space-y-10">
      {dict.length > 0 && <section><h2 className="font-display font-bold text-xl mb-4">Ascolta e scrivi</h2><Dictation {...ctx} items={dict} tag="errori" /></section>}
      {ord.length > 0 && <section><h2 className="font-display font-bold text-xl mb-4">Rimetti in ordine</h2><Order {...ctx} items={ord} tag="errori" /></section>}
      {quiz.length > 0 && <section><h2 className="font-display font-bold text-xl mb-4">Ascolta e rispondi</h2><Quiz {...ctx} items={quiz} tag="errori" /></section>}
      {vocab.length > 0 && (
        <section>
          <h2 className="font-display font-bold text-xl mb-4">Parole da ripassare</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {vocab.map((e) => {
              const pair = e.kind === 'completa' ? [CLOZE.bank[e.q.gap], CLOZE.lines.find((l) => l.includes(e.q.gap)).map((p) => (typeof p === 'string' ? p : p === e.q.gap ? CLOZE.bank[p].toUpperCase() : '…')).join('')]
                : e.kind === 'abbina' ? MATCH[e.q.k] : [PICTURES[e.q.k].word, PICTURES[e.q.k].en]
              return <div key={e.id} className="rounded-2xl border border-divider bg-surface p-4"><p className="font-display font-bold text-lg">{pair[0]}</p><p className="text-muted">{pair[1]}</p></div>
            })}
          </div>
        </section>
      )}
    </div>
  )
}
