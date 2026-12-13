import { useEffect, useMemo, useRef, useState } from 'react'
import { Play, Pause, RotateCcw, Volume2, ArrowDown, Languages, BookOpenText, NotebookPen } from 'lucide-react'
import { Navbar, Footer } from '../components/Shell.jsx'
import { LESSON, CUES, PARAGRAPHS, LANGS, NOTES } from './ep38.js'
import { useAudio, fmt } from './useClip.js'
import { ExercisesSection } from './Exercises.jsx'

const SIZES = ['text-base', 'text-lg', 'text-xl', 'text-2xl']

export default function LessonPage() {
  const audio = useAudio(LESSON.audio)
  const { time, playing, clipKey, toggle, seek, clip } = audio
  const [tab, setTab] = useState('testo')
  const [lang, setLang] = useState('')
  const [size, setSize] = useState(1)
  const box = useRef(null)
  const lineRefs = useRef([])

  useEffect(() => { window.scrollTo(0, 0); document.title = `Lezione: episodio ${LESSON.number} | italianando` }, [])

  const active = useMemo(() => CUES.findIndex(([s, e]) => time >= s && time < e + 0.05), [time])

  // keep the spoken line in view inside the transcript box (getBoundingClientRect, not offsetTop)
  useEffect(() => {
    if (active < 0 || tab !== 'testo' || !playing || clipKey) return
    const el = lineRefs.current[active]
    const b = box.current
    if (!el || !b) return
    const er = el.getBoundingClientRect()
    const br = b.getBoundingClientRect()
    if (er.top < br.top + 40 || er.bottom > br.bottom - 40) {
      b.scrollTo({ top: b.scrollTop + (er.top - br.top) - br.height / 3, behavior: 'smooth' })
    }
  }, [active, tab, playing, clipKey])

  const pct = Math.min(100, (time / LESSON.duration) * 100)

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar overHero={false} />
      <main className="pt-32 sm:pt-36 pb-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          {/* Title */}
          <div className="flex items-start gap-5 sm:gap-7">
            <img src="/img/podcast-cover.webp" alt="The italianando podcast" className="h-20 w-20 sm:h-28 sm:w-28 shrink-0 rounded-2xl shadow-xl shadow-ink/15 -rotate-3" />
            <div className="min-w-0">
              <p className="eyebrow text-primary flex items-center gap-3"><span className="h-px w-8 bg-primary/50" />Lezione interattiva · Episodio {LESSON.number}</p>
              <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.05]">{LESSON.title}</h1>
              <p className="mt-2 font-serif italic text-xl sm:text-2xl text-primary">{LESSON.subtitle}</p>
            </div>
          </div>

          {/* Player: right under the title, not sticky */}
          <div className="mt-8 rounded-[1.75rem] bg-deep text-white p-5 sm:p-6 shadow-2xl shadow-deep/30">
            <div className="flex items-center gap-4">
              <button onClick={toggle} aria-label={playing && !clipKey ? 'Pausa' : 'Ascolta'}
                className="magnetic-btn flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-ink shadow-lg shadow-accent/30">
                {playing && !clipKey ? <Pause className="h-6 w-6" fill="currentColor" /> : <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />}
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-white/60">Ascolta: <span className="text-white font-semibold">{LESSON.title}</span></p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="font-mono text-xs text-white/60 w-10">{fmt(time)}</span>
                  <input type="range" min="0" max={LESSON.duration} step="0.1" value={time}
                    onChange={(e) => seek(parseFloat(e.target.value), playing)}
                    style={{ background: `linear-gradient(to right, #F6D33C ${pct}%, rgba(255,255,255,.18) ${pct}%)` }}
                    className="lesson-range flex-1" aria-label="Posizione nell'episodio" />
                  <span className="font-mono text-xs text-white/60 w-10 text-right">{fmt(LESSON.duration)}</span>
                </div>
              </div>
              <button onClick={() => seek(0)} aria-label="Ricomincia" className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition">
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Translation selector: directly under the player */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label htmlFor="lang" className="flex items-center gap-2 text-sm font-semibold text-ink/80"><Languages className="h-4 w-4 text-primary" />Traduzione</label>
            <select id="lang" value={lang} onChange={(e) => setLang(e.target.value)}
              className="rounded-full border border-divider bg-surface px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/40">
              <option value="">Nessuna traduzione</option>
              {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </div>

          {/* Tabs + font size */}
          <div className="mt-8 flex items-center justify-between gap-3 border-b border-divider">
            <div className="flex gap-1">
              {[['testo', 'Testo', BookOpenText], ['note', 'Note', NotebookPen]].map(([k, label, Icon]) => (
                <button key={k} onClick={() => setTab(k)}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-3 -mb-px border-b-2 font-semibold text-sm sm:text-base transition ${tab === k ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink'}`}>
                  <Icon className="h-4 w-4" />{label}{k === 'note' && <span className="ml-1 rounded-full bg-primary-light text-primary text-xs px-2 py-0.5">{NOTES.length}</span>}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 pb-1">
              <button onClick={() => setSize((s) => Math.max(0, s - 1))} disabled={size === 0} aria-label="Testo più piccolo"
                className="h-9 w-10 rounded-full border border-divider bg-surface font-display font-bold text-sm disabled:opacity-40 hover:border-primary transition">A−</button>
              <button onClick={() => setSize((s) => Math.min(SIZES.length - 1, s + 1))} disabled={size === SIZES.length - 1} aria-label="Testo più grande"
                className="h-9 w-10 rounded-full border border-divider bg-surface font-display font-bold text-base disabled:opacity-40 hover:border-primary transition">A+</button>
            </div>
          </div>

          {tab === 'testo' ? (
            <div ref={box} className="mt-5 h-[30rem] sm:h-[34rem] overflow-y-auto rounded-[1.5rem] border border-divider bg-surface p-5 sm:p-8 shadow-sm scroll-smooth">
              <div className="space-y-7">
                {PARAGRAPHS.map((p, pi) => {
                  const tr = lang ? p.tr[lang] : null
                  return (
                    <div key={pi}>
                      <p className={`${SIZES[size]} leading-relaxed`}>
                        {p.cues.map((ci) => {
                          const [s, , text, l] = CUES[ci]
                          const on = ci === active
                          return (
                            <span key={ci} ref={(el) => (lineRefs.current[ci] = el)} onClick={() => seek(s)}
                              className={`cursor-pointer rounded-md px-0.5 transition-colors ${on ? 'bg-accent/70 text-ink' : 'hover:bg-primary-light/60'} ${l === 'en' ? 'text-muted' : 'text-ink font-medium'}`}>
                              {text}{' '}
                            </span>
                          )
                        })}
                      </p>
                      {tr && <p className={`mt-2 border-l-2 border-primary/40 pl-3 font-serif italic text-primary-dark/80 ${size > 1 ? 'text-xl' : 'text-lg'}`}>{tr}</p>}
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {NOTES.map((n) => {
                const start = CUES[n.cue[0]][0]
                const end = CUES[n.cue[n.cue.length - 1]][1]
                const key = 'note-' + n.word
                const on = clipKey === key
                return (
                  <article key={n.word} className="rounded-[1.5rem] border border-divider bg-surface p-5 sm:p-6 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className={`font-display font-bold text-ink ${size > 1 ? 'text-2xl' : 'text-xl'}`}>{n.word}</h3>
                        <p className="font-mono text-[11px] uppercase tracking-widest text-muted mt-1">{n.type}</p>
                      </div>
                      <button onClick={() => clip(start, end, key)} aria-label={`Ascolta la frase con “${n.word}”`}
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition ${on ? 'bg-primary text-white' : 'bg-primary-light text-primary hover:bg-primary hover:text-white'}`}>
                        {on ? <Pause className="h-4 w-4" fill="currentColor" /> : <Volume2 className="h-5 w-5" />}
                      </button>
                    </div>
                    <p className={`mt-3 ${size > 1 ? 'text-lg' : ''}`}>{n.def}</p>
                    <p className="mt-1 text-sm text-muted"><span className="font-semibold text-ink/70">EN:</span> {n.en}</p>
                    <p className="mt-4 rounded-xl bg-background px-4 py-3 text-sm italic text-ink/80">“{n.cue.map((c) => CUES[c][2]).join(' ')}”</p>
                    {n.note && <p className="mt-3 text-sm text-leaf">{n.note}</p>}
                  </article>
                )
              })}
            </div>
          )}

          {/* Jump to the exercises below */}
          <a href="#esercizi" onClick={(e) => { e.preventDefault(); document.getElementById('esercizi')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="group mt-10 flex items-center justify-between gap-4 rounded-[1.75rem] bg-primary text-white p-6 sm:p-8 shadow-xl shadow-primary/25 hover:bg-primary-dark transition">
            <div>
              <p className="eyebrow text-white/70">Qui sotto</p>
              <p className="mt-2 font-display font-bold text-2xl sm:text-3xl">Fai gli esercizi</p>
              <p className="mt-1 text-white/75">8 esercizi sulle parole e le frasi di questo episodio, tutti in questa pagina.</p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-ink group-hover:translate-y-1 transition"><ArrowDown className="h-6 w-6" /></span>
          </a>

          <div className="mt-24">
            <ExercisesSection audio={audio} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
