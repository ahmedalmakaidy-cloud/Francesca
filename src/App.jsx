import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight, ArrowRight, Play, Pause, Headphones, Mail, CheckCircle2, BadgeCheck, MapPin,
  MessageCircle, BookOpenText, Coffee, Landmark, PartyPopper, Map, Quote, Mic2,
  Upload, X, Sparkles, Languages, Footprints, FileAudio,
} from 'lucide-react'
import { Navbar, Footer } from './components/Shell.jsx'
import { LINKS, IMG, STATS, WORDS } from './data/site.js'
import POSTS from './data/posts.json'

gsap.registerPlugin(ScrollTrigger)

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useReveal(selector, opts = {}) {
  const ref = useRef(null)
  useEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.from(selector, {
        scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true },
        y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', ...opts,
      })
    }, ref)
    return () => ctx.revert()
  }, [])
  return ref
}

function Eyebrow({ children, light = false, className = '' }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${light ? 'text-accent' : 'text-primary'} ${className}`}>
      <span className={`h-px w-8 ${light ? 'bg-accent/60' : 'bg-primary/50'}`} />
      {children}
    </p>
  )
}

const postById = (id) => POSTS.find((p) => p.id === id)

/* ----------------------------------------------------------------
   1. Hero
---------------------------------------------------------------- */
const FLOATING = [
  { w: "l'edera", d: 'Day 18', t: 'top-[2%] -left-16', delay: '0s' },
  { w: 'il cancello', d: 'Day 17', t: 'top-[34%] -right-12', delay: '1.4s' },
  { w: 'lo specchio', d: 'Day 16', t: 'bottom-[6%] -left-10', delay: '0.7s' },
]

function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-img', { scale: 1.12, duration: 2.4, ease: 'power2.out' })
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-cta, .hero-meta', { y: 24, opacity: 0, duration: 0.8, delay: 0.8, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.hero-portrait', { scale: 0.85, opacity: 0, duration: 1.2, delay: 0.6, ease: 'power3.out' })
      gsap.from('.hero-bubble', { scale: 0.6, opacity: 0, duration: 0.7, delay: 1.3, stagger: 0.18, ease: 'back.out(2)' })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden bg-deep">
      <img
        src={IMG.hero}
        alt="Rows of blue beach umbrellas on the Amalfi coast"
        className="hero-img absolute inset-0 h-full w-full object-cover object-center brightness-[0.7] saturate-[1.1]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/90 via-deep/55 to-primary-dark/40" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-deep via-deep/70 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-16 min-h-[100dvh] grid lg:grid-cols-12 gap-10 items-end lg:items-center">
        <div className="lg:col-span-7 lg:pt-10 min-w-0">
          <img src={IMG.francesca} alt="Francesca" className="hero-meta lg:hidden h-16 w-16 rounded-full object-cover mb-5 ring-4 ring-accent/70" />
          <p className="hero-meta eyebrow text-white/80 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-accent">Ciao, sono Francesca</span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            Madrelingua from Molise
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span className="inline-flex items-center gap-1"><BadgeCheck className="h-3.5 w-3.5 text-primary-light" /> 42.6K on Instagram</span>
          </p>
          <h1 className="font-display font-extrabold text-[44px] leading-[0.98] sm:text-7xl lg:text-[88px] text-white tracking-tight text-balance">
            <span className="hero-line-1 block">Speak Italian</span>
            <span className="hero-line-2 block font-serif italic font-normal text-accent text-[52px] sm:text-[84px] lg:text-[104px] leading-[0.95] tracking-normal">like a native.</span>
          </h1>
          <p className="hero-meta mt-7 max-w-xl text-white/80 text-base sm:text-lg leading-relaxed">
            Practical, fun tips and facts about Italy and Italian: a new word every day, a podcast in Italian and English,
            and a weekly letter with five things you should know. <span className="text-white font-medium">All free.</span>
          </p>
          <div className="hero-cta mt-9 flex flex-wrap gap-3">
            <a href="#guida" className="magnetic-btn inline-flex items-center gap-2 bg-accent text-ink px-6 py-3.5 rounded-full font-bold shadow-lg shadow-accent/25">
              Get the free greetings guide <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#podcast" className="magnetic-btn inline-flex items-center gap-2 glass-dark text-white px-6 py-3.5 rounded-full font-semibold border border-white/15">
              <Headphones className="h-4 w-4" /> Listen to the podcast
            </a>
          </div>

          <div className="hero-meta mt-14 grid grid-cols-3 gap-4 max-w-lg border-t border-white/15 pt-6">
            {[
              ['42.6K', 'learners on Instagram'],
              ['637', 'posts & mini lessons'],
              ['38', 'podcast episodes'],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-display font-bold text-2xl sm:text-3xl text-white">{n}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Portrait + floating "word of the day" reel captions */}
        <div className="hidden lg:flex lg:col-span-5 justify-center">
          <div className="hero-portrait relative w-[360px] xl:w-[400px] aspect-square">
            <div className="absolute -inset-6 rounded-full border border-dashed border-white/25 animate-spin-slow" />
            <div className="absolute -inset-1 rounded-full bg-accent/30 blur-2xl" />
            <img src={IMG.francesca} alt="Francesca, the voice of italianando" className="relative h-full w-full rounded-full object-cover shadow-2xl shadow-deep/60" />
            <span className="absolute -bottom-2 right-6 text-5xl animate-float" style={{ animationDelay: '0.4s' }} aria-hidden="true">🍋</span>
            <div aria-hidden="true">
              {FLOATING.map((f) => (
                <span key={f.w} className={`hero-bubble absolute ${f.t} animate-float`} style={{ animationDelay: f.delay }}>
                  <span className="block rounded-xl bg-white px-3.5 py-2 shadow-xl shadow-deep/40">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-primary">{f.d} · parola</span>
                    <span className="block font-display font-bold text-ink text-lg leading-tight">{f.w}</span>
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-3 z-10" aria-hidden="true">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/50 [writing-mode:vertical-rl]">Scorri</span>
        <span className="relative h-16 w-px bg-white/20 overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-6 bg-accent animate-[scrollcue_2s_ease-in-out_infinite]" />
        </span>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(300%)}}`}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Marquee: the words of her "a word a day until 100K" series
---------------------------------------------------------------- */
function WordMarquee() {
  const items = [...WORDS, ...WORDS]
  return (
    <div className="relative bg-primary text-white py-4 overflow-hidden border-y border-primary-dark" aria-label="Words from Francesca's word-a-day series">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="flex items-baseline gap-2">
              <span className="font-serif italic text-2xl">{w.art === 'verbo' ? '' : w.art} {w.it}</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/60">{w.en}</span>
            </span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   2. Features: three live demo cards
---------------------------------------------------------------- */
function WordShuffler() {
  const [stack, setStack] = useState(WORDS.slice(-3).reverse())
  useEffect(() => {
    const id = setInterval(() => setStack((p) => { const n = [...p]; n.unshift(n.pop()); return n }), 2800)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="relative h-48 w-full">
      {stack.map((w, i) => (
        <div
          key={w.it}
          style={{
            transform: `translate(${i * 12}px, ${i * 12}px) scale(${1 - i * 0.05})`,
            zIndex: 3 - i, opacity: 1 - i * 0.28,
            filter: i ? `blur(${i}px)` : 'none',
            transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1), opacity 0.6s ease, filter 0.6s ease',
          }}
          className="absolute inset-0 right-6 bottom-6 quaderno border border-divider rounded-3xl p-5 shadow-md"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white bg-primary px-2 py-1 rounded-md">Day {w.day}</span>
            <span className="text-2xl" aria-hidden="true">{w.emoji}</span>
          </div>
          <div className="mt-3 font-display font-extrabold text-3xl text-ink tracking-tight">
            <span className="text-primary font-semibold text-xl mr-1">({w.art})</span>{w.it.toUpperCase()}
          </div>
          <div className="text-sm text-muted mt-1">= {w.en}</div>
          <div className="font-hand text-xl text-primary mt-1 leading-none">Did you know it? 👀👇</div>
        </div>
      ))}
    </div>
  )
}

/* Signature animation, re-skinned for italianando: lemons and accented vowels fall
   from the podcast waveform onto the speech line and send out sound ripples. */
function LemonRain() {
  const lines = [
    { it: 'Ciao a tutti!', en: 'Hi everyone!', tone: 'primary' },
    { it: 'Andiamo in centro', en: "Let's go downtown", tone: 'leaf' },
    { it: 'Cosa metto in valigia?', en: 'What do I pack?', tone: 'accent' },
    { it: 'Chiacchiere a passeggio', en: 'Chats on a walk', tone: 'primary' },
  ]
  const [idx, setIdx] = useState(0)
  const [count, setCount] = useState(36)
  useEffect(() => {
    const id = setInterval(() => {
      setIdx((i) => { const n = (i + 1) % lines.length; if (n === 0) setCount((c) => (c >= 38 ? 36 : c + 1)); return n })
    }, 2400)
    return () => clearInterval(id)
  }, [])

  const drops = [
    { k: 'lemon', left: '12%', delay: '0s', dur: '2.7s', s: 24 },
    { k: 'à', left: '25%', delay: '1.3s', dur: '3s', s: 22 },
    { k: 'lemon', left: '38%', delay: '0.6s', dur: '2.9s', s: 20 },
    { k: 'è', left: '51%', delay: '1.8s', dur: '2.5s', s: 22 },
    { k: 'lemon', left: '64%', delay: '0.9s', dur: '3.1s', s: 26 },
    { k: 'ò', left: '76%', delay: '2s', dur: '2.7s', s: 20 },
    { k: 'lemon', left: '88%', delay: '0.4s', dur: '2.8s', s: 19 },
  ]
  const ripples = [{ left: '20%', delay: '0.2s' }, { left: '50%', delay: '1s' }, { left: '78%', delay: '1.8s' }]
  const l = lines[idx]
  const toneText = l.tone === 'leaf' ? 'text-leaf' : l.tone === 'accent' ? 'text-accent-dark' : 'text-primary-dark'
  const toneDot = l.tone === 'leaf' ? 'bg-leaf' : l.tone === 'accent' ? 'bg-accent' : 'bg-primary'

  return (
    <div className="relative h-48 w-full rounded-3xl overflow-hidden border border-primary/15"
      style={{ background: 'linear-gradient(180deg, #EEF5FD 0%, #E2EEFB 65%, #D6E7F9 100%)' }}>
      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-white/70 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-accent/25 blur-xl" />

      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Mic2 className="h-3.5 w-3.5 text-primary-dark" strokeWidth={2.2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-dark">Ascolta · IT → EN</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">ep.</span>
          <span className="font-display font-bold text-sm text-ink tabular-nums">#{count}</span>
        </div>
      </div>

      {/* Podcast waveform: the source */}
      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 50 }).map((_, i) => {
          const h = 3 + Math.abs(Math.sin(i * 0.7) * 12) + (i % 3) * 1.5
          return <rect key={i} x={i * 8 + 1} y={10 - h / 2} width="4" height={h} rx="2" fill="#1272D3" fillOpacity={0.22 + (i % 5) * 0.08} />
        })}
      </svg>

      <div className="absolute inset-x-0 top-14 bottom-[52px] overflow-hidden" aria-hidden="true">
        {drops.map((d, i) => (
          <span key={i} className="absolute top-0 leading-none"
            style={{ left: d.left, animation: `rain-fall ${d.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${d.delay} infinite`, transform: 'translateX(-50%)' }}>
            {d.k === 'lemon' ? (
              <svg width={d.s} height={d.s * 0.8} viewBox="0 0 24 19" style={{ filter: 'drop-shadow(0 1px 1px rgba(10,78,155,0.25))' }}>
                <ellipse cx="12" cy="10" rx="9" ry="7.2" fill="#F6D33C" />
                <path d="M3 10 Q1.4 10 1 9 M21 10 Q22.6 10 23 9" stroke="#D9AF0B" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                <ellipse cx="9" cy="7.5" rx="2.6" ry="1.4" fill="#FFF3B0" opacity="0.8" />
                <path d="M12 3 Q14 0.5 17 1.2 Q15 3.4 12 3 Z" fill="#3F7A3A" />
              </svg>
            ) : (
              <span className="font-display font-extrabold text-primary" style={{ fontSize: d.s, textShadow: '0 1px 2px rgba(10,78,155,0.2)' }}>{d.k}</span>
            )}
          </span>
        ))}
      </div>

      {/* Speech line */}
      <svg className="absolute bottom-11 left-3 right-3 h-3" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 0,6 Q 12.5,2 25,6 T 50,6 T 75,6 T 100,6 T 125,6 T 150,6 T 175,6 T 200,6" fill="none" stroke="#0A4E9B" strokeOpacity="0.45" strokeWidth="1.2" />
      </svg>
      <div className="absolute bottom-[42px] left-3 right-3 h-2" aria-hidden="true">
        {ripples.map((r, i) => (
          <span key={i} className="absolute top-0 -translate-x-1/2 rounded-full border border-primary/50"
            style={{ left: r.left, width: 4, height: 4, animation: `rain-ripple 2.4s ease-out ${r.delay} infinite` }} />
        ))}
      </div>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3 z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 shrink-0 rounded-full ${toneDot}`}>
            <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />
          </span>
          <span key={l.it} className="min-w-0 truncate" style={{ animation: 'rain-fadein 0.35s ease-out' }}>
            <span className={`font-display font-bold text-sm ${toneText}`}>{l.it}</span>
            <span className="font-mono text-[10px] text-muted"> → {l.en}</span>
          </span>
        </div>
      </div>

      <style>{`
        @keyframes rain-fall { 0% { transform: translate(-50%, -10px) rotate(0deg); opacity: 0; } 12% { opacity: 1; } 82% { opacity: 1; } 100% { transform: translate(-50%, 92px) rotate(160deg); opacity: 0; } }
        @keyframes rain-ripple { 0% { transform: translateX(-50%) scale(0.4); opacity: 0.9; } 80% { transform: translateX(-50%) scale(3.5); opacity: 0; } 100% { transform: translateX(-50%) scale(3.5); opacity: 0; } }
        @keyframes rain-fadein { from { opacity: 0; transform: translateY(2px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}

function NewsletterScheduler() {
  const days = ['L', 'M', 'M', 'G', 'V', 'S', 'D']
  const [step, setStep] = useState(0)
  const active = 4
  useEffect(() => {
    const id = setInterval(() => setStep((p) => (p + 1) % 5), 1400)
    return () => clearInterval(id)
  }, [])
  const pos = [
    { x: 8, y: 120, o: 0 }, { x: 40, y: 64, o: 1 }, { x: 22 + active * 34, y: 64, o: 1 },
    { x: 22 + active * 34, y: 64, o: 1 }, { x: 150, y: 140, o: 1 },
  ][step]
  return (
    <div className="relative h-48 w-full bg-surface border border-divider rounded-3xl p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">scopri con italianando</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/10 px-2 py-0.5 rounded-full">weekly</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 mb-4">
        {days.map((d, i) => (
          <div key={i}
            className={`flex flex-col items-center justify-center h-10 rounded-xl text-xs transition-all duration-300 ${
              step >= 3 && i === active ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/30' : 'bg-background text-ink'
            }`}>
            <span className={`font-mono text-[9px] ${step >= 3 && i === active ? 'text-white/80' : 'text-muted'}`}>{d}</span>
            <span className="font-display font-bold text-sm">{i + 8}</span>
          </div>
        ))}
      </div>
      <button tabIndex={-1} aria-hidden="true"
        className={`w-full py-3 rounded-2xl font-semibold text-xs transition-all duration-300 ${
          step === 4 ? 'bg-accent text-ink scale-[1.02] shadow-md shadow-accent/30' : 'bg-divider/60 text-muted'
        }`}>
        {step >= 3 ? '📬 5 cose da sapere · in your inbox' : 'Subscribe to the newsletter'}
      </button>
      <div className="absolute pointer-events-none transition-all duration-500 ease-out"
        style={{ left: pos.x, top: pos.y, opacity: pos.o, transform: step === 3 ? 'scale(0.85)' : 'scale(1)' }} aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#0F1B33" stroke="white" strokeWidth="1.5" strokeLinejoin="round" /></svg>
      </div>
    </div>
  )
}

function Features() {
  const ref = useReveal('.feature-card')
  const cards = [
    {
      eyebrow: '01 · Una parola al giorno', title: 'One new word, every single day',
      demo: <WordShuffler />,
      text: 'Francesca is teaching an Italian word a day until italianando reaches 100K. Short reels with the article, the meaning and a little story, then you tell her in the comments if you knew it.',
      bullets: ['Always with the article: il, lo, la, l’', 'Everyday things, not textbook lists', 'Illustrated vocab sheets to save'],
    },
    {
      eyebrow: '02 · Il podcast', title: 'Hear it in Italian, then in English',
      demo: <LemonRain />,
      text: 'Many episodes are bilingual: a sentence or two in Italian, then the same in English, so you check yourself as you go. Others take you along on a walk, to the beach or a weekend in the village.',
      bullets: ['Listening practice at your level', 'Transcripts on the blog', 'Spotify, Deezer and RSS'],
    },
    {
      eyebrow: '03 · La newsletter', title: 'Five things you should know, every week',
      demo: <NewsletterScheduler />,
      text: '“scopri con italianando” lands in your inbox once a week with five things about Italy and Italian: an expression, a tradition, a place, a word, a curiosity.',
      bullets: ['Free, one email a week', 'Language and culture together', 'Unsubscribe whenever you like'],
    },
  ]
  return (
    <section id="metodo" ref={ref} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <Eyebrow>Il metodo italianando</Eyebrow>
          <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-balance">
            Italian you can use <span className="font-serif italic font-normal text-primary">tomorrow morning.</span>
          </h2>
          <p className="mt-6 text-muted text-base sm:text-lg leading-relaxed max-w-2xl">
            <em className="font-serif text-xl text-ink">Italianando</em> means “doing Italian”. The focus is the spoken language:
            the expressions, words and phrases Italians actually use, plus the curiosities and facts about the culture
            that make them make sense.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((c) => (
            <article key={c.title} className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8 flex flex-col">
              <p className="eyebrow text-primary">{c.eyebrow}</p>
              <h3 className="mt-3 font-display font-bold text-xl sm:text-2xl leading-tight min-h-[3.5rem]">{c.title}</h3>
              <div className="mt-6">{c.demo}</div>
              <p className="mt-6 text-sm sm:text-base text-muted leading-relaxed">{c.text}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {c.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5"><CheckCircle2 className="h-4 w-4 mt-0.5 text-primary shrink-0" />{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="magnetic-btn inline-flex items-center gap-2 bg-ink text-white px-6 py-3 rounded-full font-semibold">
            Follow the word-a-day series <ArrowUpRight className="h-4 w-4" />
          </a>
          <span className="font-hand text-2xl text-primary">Fammi sapere nei commenti! 👇</span>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   3. Pillars: count-ups
---------------------------------------------------------------- */
function CountUp({ end, decimals = 0, suffix = '', duration = 2000 }) {
  const [v, setV] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const t0 = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / duration)
          setV(end * (1 - Math.pow(1 - t, 3)))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end, duration])
  return <span ref={ref} className="tabular-nums">{v.toFixed(decimals)}{suffix}</span>
}

function Pillars() {
  const ref = useReveal('.pillar')
  const items = [
    { label: 'Learners on Instagram', n: STATS.followers, dec: 1, suf: 'K', text: 'A verified, growing community that comments, guesses and answers back in Italian on every word of the day.' },
    { label: 'Posts & mini lessons', n: STATS.posts, dec: 0, suf: '', text: 'Reels, illustrated vocabulary sheets and short lessons, from “come si dice?” to beach words and Dante.' },
    { label: 'Podcast episodes', n: STATS.episodes, dec: 0, suf: '', text: 'Since 2020: chats on a walk, trips to Napoli and Puglia, sagre, Sanremo, and great Italian women.' },
  ]
  return (
    <section ref={ref} className="relative py-24 sm:py-28 bg-surface border-y border-divider overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid lg:grid-cols-3 lg:divide-x divide-divider gap-12 lg:gap-0">
        {items.map((p) => (
          <div key={p.label} className="pillar lg:px-10 first:lg:pl-0 last:lg:pr-0">
            <p className="eyebrow text-muted">{p.label}</p>
            <div className="mt-4 font-display font-extrabold text-7xl sm:text-8xl tracking-tight gradient-text leading-none">
              <CountUp end={p.n} decimals={p.dec} suffix={p.suf} />
            </div>
            <div className="relative mt-6 h-px bg-divider overflow-hidden">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent" style={{ animation: 'pillar-sweep 3s ease-in-out infinite' }} />
            </div>
            <p className="mt-6 text-muted leading-relaxed max-w-sm">{p.text}</p>
          </div>
        ))}
      </div>
      <style>{`@keyframes pillar-sweep { 0% { transform: translateX(-100%); } 50% { transform: translateX(100%); } 100% { transform: translateX(100%); } }`}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   4. Percorso: sticky stack
---------------------------------------------------------------- */
const STEPS = [
  {
    n: '01', tag: 'Inizia qui', title: 'Start by saying hello properly', it: 'Ciao, salve, buongiorno… e buonasera?',
    text: 'Greetings are the first step in any language. The free italianando guide covers the basic Italian greetings with examples, explanations and audio, so you hear how each one is pronounced.',
    bullets: ['A 20-page PDF, free', 'Tap the speaker icon to hear the pronunciation', 'Formal or informal: when to use which'],
    cta: { label: 'Get the guide', href: '#guida', internal: true }, img: IMG.guide, alt: 'Pages of the italianando full greetings guide', fit: 'contain', bg: 'bg-primary',
  },
  {
    n: '02', tag: 'Ogni giorno', title: 'Pick up a little Italian every day', it: 'Poco e spesso.',
    text: 'A word of the day, “6 ways to say I like it”, false friends, the Italian breakfast, idioms with prendere. Bite-size reels and illustrated sheets you can save and review on the bus.',
    bullets: ['Reels with English captions', 'Vocabulary sheets by theme', 'Quizzes and “did you know it?” prompts'],
    cta: { label: 'Follow on Instagram', href: LINKS.instagram }, img: IMG.miniLessons, alt: 'A collage of italianando reels and illustrated vocabulary sheets', fit: 'cover', bg: 'bg-background',
  },
  {
    n: '03', tag: 'Ascolta', title: 'Train your ear with real conversations', it: 'Vieni con me!',
    text: 'In “Chiacchiere a passeggio” Francesca takes you along on a walk and tells you about her week. Then there are weekends in the village, a day in Napoli, a week in Puglia: real Italian at a natural pace.',
    bullets: ['Bilingual episodes for beginners', 'Native-speed chats for intermediates', 'Transcripts to read along'],
    cta: { label: 'Listen now', href: '#podcast', internal: true }, img: IMG.vicolo, alt: 'A quiet stone street in an Italian village', fit: 'cover', bg: 'bg-background',
  },
]

function Percorso() {
  const ref = useReveal('.step-card', { stagger: 0.12 })
  return (
    <section id="percorso" ref={ref} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-8 items-end">
          <div>
            <Eyebrow>Il tuo percorso</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
              Three small steps, <span className="font-serif italic font-normal text-primary">zero pressure.</span>
            </h2>
          </div>
          <p className="text-muted text-base sm:text-lg leading-relaxed lg:max-w-md lg:justify-self-end">
            No grammar marathons. Start with the words you need on day one, build a daily habit, then let your ear do the rest.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <article key={s.n} className="step-card flex flex-col rounded-[2rem] bg-surface border border-divider shadow-xl shadow-ink/5 overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <div className={`relative aspect-[4/3] ${s.bg}`}>
                <img src={s.img} alt={s.alt} loading="lazy" className={`absolute inset-0 h-full w-full ${s.fit === 'contain' ? 'object-contain p-4' : 'object-cover'}`} />
                {s.fit !== 'contain' && <div className="absolute inset-0 bg-gradient-to-t from-deep/30 to-transparent" />}
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="font-display font-extrabold text-5xl text-primary/20 leading-none">{s.n}</span>
                  <span className="font-mono text-xs uppercase tracking-widest bg-accent/40 text-ink px-3 py-1 rounded-full">{s.tag}</span>
                </div>
                <h3 className="mt-5 font-display font-bold text-2xl tracking-tight">{s.title}</h3>
                <p className="font-hand text-2xl text-primary mt-1">{s.it}</p>
                <p className="mt-4 text-muted leading-relaxed">{s.text}</p>
                <ul className="mt-5 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />{b}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <a href={s.cta.href} {...(s.cta.internal ? {} : { target: '_blank', rel: 'noreferrer' })}
                    className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold">
                    {s.cta.label} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Podcast: a real player for her latest episodes
---------------------------------------------------------------- */
function PodcastPlayer() {
  const ref = useReveal('.ep-row', { y: 24 })
  const episodes = POSTS.filter((p) => p.audio).slice(0, 6)
  const audio = useRef(null)
  const [current, setCurrent] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  const toggle = (ep) => {
    const a = audio.current
    if (!a) return
    if (current?.id === ep.id) {
      if (a.paused) { a.play(); setPlaying(true) } else { a.pause(); setPlaying(false) }
      return
    }
    a.src = ep.audio
    setCurrent(ep); setProgress(0)
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }

  useEffect(() => {
    const a = audio.current
    if (!a) return
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0)
    const onEnd = () => setPlaying(false)
    a.addEventListener('timeupdate', onTime); a.addEventListener('ended', onEnd)
    return () => { a.removeEventListener('timeupdate', onTime); a.removeEventListener('ended', onEnd) }
  }, [])

  const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })

  return (
    <section id="podcast" ref={ref} className="relative py-24 sm:py-32 bg-deep text-white overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] grid-bg" />
      <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-primary/40 blur-3xl" />
      <audio ref={audio} preload="none" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 min-w-0">
          <img src="/img/podcast-cover.webp" alt="The italianando podcast by Francesca Francario" width="640" height="640"
            className="mb-8 h-32 w-32 sm:h-36 sm:w-36 rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/15 -rotate-3" />
          <Eyebrow light>Il podcast di italianando</Eyebrow>
          <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
            Press play, <span className="font-serif italic font-normal text-accent">vieni con me.</span>
          </h2>
          <p className="mt-6 text-white/70 text-base sm:text-lg leading-relaxed">
            “Buongiorno buongiornissimo e bentornati!” Every episode is a slice of real Italian life, told slowly and clearly.
            Listen right here, or follow the show wherever you listen.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={LINKS.spotify} target="_blank" rel="noreferrer" className="magnetic-btn inline-flex items-center gap-2 bg-accent text-ink px-5 py-3 rounded-full font-bold text-sm">
              <Headphones className="h-4 w-4" /> Follow on Spotify
            </a>
            <a href={LINKS.deezer} target="_blank" rel="noreferrer" className="magnetic-btn inline-flex items-center gap-2 bg-white/10 border border-white/15 px-5 py-3 rounded-full font-semibold text-sm">
              Deezer <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Now playing */}
          <div className="mt-10 rounded-3xl glass-dark border border-white/10 p-5">
            <div className="flex items-center gap-4">
              <img src="/img/podcast-cover.webp" alt="" className="h-14 w-14 shrink-0 rounded-xl" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">{current ? 'In ascolto' : 'Scegli un episodio'}</p>
                <p className="mt-1 font-display font-bold text-lg leading-snug line-clamp-2">{current ? current.title : 'Pick an episode to start listening'}</p>
              </div>
            </div>
            <div className="mt-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-accent rounded-full transition-[width] duration-300" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="mt-4 flex items-end gap-[3px] h-6" aria-hidden="true">
              {Array.from({ length: 40 }).map((_, i) => (
                <span key={i} className="w-1 rounded-full bg-primary-light/60"
                  style={{ height: `${25 + Math.abs(Math.sin(i * 0.9)) * 75}%`, transformOrigin: 'bottom', animation: playing ? `eq 1s ease-in-out ${(i % 7) * 0.08}s infinite alternate` : 'none' }} />
              ))}
            </div>
          </div>
        </div>

        <ol className="lg:col-span-7 min-w-0 divide-y divide-white/10 border-y border-white/10">
          {episodes.map((ep) => {
            const active = current?.id === ep.id
            const num = (ep.title.match(/#(\d+)/) || [])[1]
            return (
              <li key={ep.id} className="ep-row">
                <div className={`group flex items-center gap-4 sm:gap-6 py-5 px-2 sm:px-4 rounded-2xl transition ${active ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'}`}>
                  <button onClick={() => toggle(ep)} aria-label={`${active && playing ? 'Pause' : 'Play'} ${ep.title}`}
                    className={`shrink-0 flex h-12 w-12 items-center justify-center rounded-full transition ${active ? 'bg-accent text-ink' : 'bg-white/10 text-white group-hover:bg-primary'}`}>
                    {active && playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current ml-0.5" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">{num ? `Ep. ${num} · ` : ''}{fmt(ep.date)}</p>
                    <p className="mt-1 font-display font-semibold text-base sm:text-lg leading-snug truncate">{ep.title.replace(/\s*#\d+\s*$/, '')}</p>
                  </div>
                  <a href={ep.link} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1 text-xs text-white/50 hover:text-accent shrink-0">
                    Transcript <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
      <style>{`@keyframes eq { from { transform: scaleY(0.35); } to { transform: scaleY(1); } }`}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   5. Discover Italy: 6-tile dark grid
---------------------------------------------------------------- */
const TOPICS = [
  { icon: MessageCircle, title: 'Everyday words', it: 'Parole di tutti i giorni', text: 'Doorbells, gates, headphones, ivy: the vocabulary of real life, one word a day.', href: LINKS.instagram, img: '/img/ig/everyday.webp', pos: '50% 0%', alt: 'Francesca’s illustrated sheet of useful countryside words' },
  { icon: Languages, title: 'Expressions & proverbs', it: 'Modi di dire', text: 'What Italians mean by “una rondine non fa primavera”, and how to say “I’m running late”.', post: 205, img: '/img/ig/expressions.webp', pos: '50% 22%', alt: 'Francesca smiling in a “Can you guess these words?” reel' },
  { icon: Coffee, title: 'Food & coffee culture', it: 'Caffè, merenda, aperitivo', text: 'How to order a coffee, what a merenda is, and the Neapolitan caffè sospeso.', post: 267, img: '/img/ig/food-coffee.webp', pos: '50% 50%', alt: 'A cappuccino dusted with cocoa at an Italian café on a Sunday morning' },
  { icon: PartyPopper, title: 'Sagre & traditions', it: 'Feste di paese', text: 'Village food festivals, i giorni della merla, Sanremo week and the World Pizza Day.', post: 798, img: '/img/ig/traditions.webp', pos: '50% 12%', alt: 'Masked revellers at an Italian Carnival celebration' },
  { icon: Map, title: 'Places off the postcard', it: 'Luoghi', text: 'Pisa beyond the tower, a week in Puglia, a day in Napoli, a weekend in Pievepelago.', post: 1044, img: '/img/ig/places.webp', pos: '50% 72%', alt: 'A hilltop village in the Italian countryside on a Sunday morning' },
  { icon: Landmark, title: 'Great Italians', it: 'Grandi italiani', text: 'Dante on his 700th anniversary, Leopardi, and seven great Italian women.', post: 2063, img: '/img/ig/great-italians.webp', pos: '50% 100%', alt: 'An ancient Roman arch in an abandoned Roman town' },
]

function DiscoverGrid() {
  const ref = useReveal('.topic-tile', { y: 30, stagger: 0.08 })
  return (
    <section id="scopri" ref={ref} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-8 items-end">
          <div>
            <Eyebrow>Scopri l’Italia</Eyebrow>
            <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
              The language <span className="font-serif italic font-normal text-primary">and</span> the&nbsp;country behind&nbsp;it.
            </h2>
          </div>
          <p className="text-muted text-base sm:text-lg leading-relaxed lg:max-w-md lg:justify-self-end">
            Words make more sense once you know where they come from. Pick a door and walk in.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-[2rem] overflow-hidden bg-[#1E3152]">
          {TOPICS.map((t, i) => {
            const Icon = t.icon
            const href = t.href || postById(t.post)?.link || '/journal'
            return (
              <a key={t.title} href={href} target="_blank" rel="noreferrer"
                className="topic-tile group relative bg-deep flex flex-col overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={t.img} alt={t.alt} loading="lazy" style={{ objectPosition: t.pos }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/20 to-transparent" />
                  <span className="absolute top-4 right-5 font-mono text-xs text-white/80">0{i + 1}</span>
                </div>
                <div className="relative flex flex-1 flex-col px-8 sm:px-10 pb-8 sm:pb-10 -mt-6">
                  <span className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/25 group-hover:to-primary-dark/10 transition-all duration-500" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-deep border border-white/10 text-accent group-hover:bg-accent group-hover:text-ink transition">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="relative mt-6 font-display font-bold text-2xl text-white">{t.title}</h3>
                  <p className="relative font-serif italic text-lg text-primary-light/80">{t.it}</p>
                  <p className="relative mt-3 text-sm text-white/60 leading-relaxed flex-1">{t.text}</p>
                  <span className="relative mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white/70 group-hover:text-accent transition">
                    Esplora <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </span>
                </div>
              </a>
            )
          })}
        </div>
        <div className="mt-8 text-center">
          <Link to="/journal" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline underline-offset-4">
            Browse all {POSTS.length} articles and episodes in the Journal <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   About Francesca
---------------------------------------------------------------- */
function About() {
  const ref = useReveal('.about-reveal')
  const facts = [
    { icon: MapPin, k: 'From', v: 'Molise, born and raised in Italy' },
    { icon: Footprints, k: 'Then', v: 'Moved abroad for university' },
    { icon: Sparkles, k: 'Now', v: 'Making Italian fun & easy since 2020' },
  ]
  return (
    <section id="chi-sono" ref={ref} className="relative py-24 sm:py-32 bg-surface border-y border-divider overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 about-reveal">
          <div className="relative max-w-md mx-auto">
            <img src={IMG.collage} alt="Francesca's italianando reels: Easter words, how to say April Fool's, Dante week" loading="lazy"
              className="rounded-[2rem] shadow-2xl shadow-ink/15 rotate-[-2deg] w-full" />
            <div className="absolute -bottom-6 -right-4 sm:-right-8 w-40 sm:w-48 rotate-[4deg] rounded-2xl bg-white p-2 shadow-xl">
              <img src={IMG.francesca} alt="Portrait of Francesca" loading="lazy" className="rounded-xl" />
              <p className="font-hand text-xl text-center text-primary mt-1">Ciao! sono io 👋</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pl-8">
          <Eyebrow className="about-reveal">Chi sono</Eyebrow>
          <h2 className="about-reveal mt-5 font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-[1.04]">
            I only fell in love with Italy <span className="font-serif italic font-normal text-primary">once I left it.</span>
          </h2>
          <div className="about-reveal mt-7 space-y-5 text-muted text-base sm:text-lg leading-relaxed max-w-2xl">
            <p>
              I’m Francesca, born and raised in Italy. I never truly appreciated where I came from until I moved away for university.
              Living abroad made me miss home: the warmth and friendliness of the people, the weather, the food, the hand gestures, even
              the “too emotional and dramatic” side we Italians have.
            </p>
            <p>
              So I started italianando, to take you on a discovery journey across Italy: the language, the people, the traditions,
              the sagre, the dialects that sound like a different language, the sayings that change from town to town.
            </p>
          </div>
          <blockquote className="about-reveal mt-8 relative pl-6 border-l-4 border-accent">
            <Quote className="absolute -left-3 -top-4 h-6 w-6 text-primary bg-surface" />
            <p className="font-serif italic text-2xl sm:text-3xl text-ink leading-snug">
              “There’s so much to discover about Italy, and I can’t wait to take you on this journey.”
            </p>
            <footer className="mt-3 font-hand text-2xl text-primary">A presto, Francesca</footer>
          </blockquote>
          <dl className="about-reveal mt-10 grid sm:grid-cols-3 gap-4">
            {facts.map(({ icon: Icon, k, v }) => (
              <div key={k} className="rounded-2xl bg-background border border-divider p-4">
                <Icon className="h-4 w-4 text-primary" />
                <dt className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="mt-1 text-sm font-medium text-ink leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   6. Trust signals
---------------------------------------------------------------- */
function Trust() {
  const ref = useReveal('.trust-badge', { y: 24, stagger: 0.15 })
  const badges = [
    { icon: BadgeCheck, title: 'Verified creator', text: '42.6K learners follow italianando on Instagram, plus YouTube, TikTok and Facebook.' },
    { icon: Mic2, title: 'Native speaker, real voice', text: 'Everything is written and recorded by Francesca, a madrelingua from Molise. No AI voices, no scripts read by actors.' },
    { icon: BookOpenText, title: 'Free since 2020', text: '39 articles and episodes, 600+ posts and a free greetings guide. Supported by learners who buy her a cappuccino.' },
  ]
  return (
    <section ref={ref} className="relative py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid md:grid-cols-3 gap-6">
        {badges.map(({ icon: Icon, title, text }) => (
          <div key={title} className="trust-badge flex gap-5 rounded-3xl border border-divider bg-surface p-6 sm:p-7">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-bold text-lg">{title}</h3>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Free guide + newsletter (the main conversion)
---------------------------------------------------------------- */
const inputCls = 'w-full rounded-2xl border border-divider bg-white px-4 py-3.5 text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-primary transition'

function GuideCta() {
  const ref = useReveal('.guide-reveal')
  const [state, setState] = useState('idle')
  const submit = (e) => {
    e.preventDefault()
    setState('sending')
    // TODO(francesca): connect to Kit (one newsletter tool instead of three). Demo only: nothing is sent.
    setTimeout(() => setState('sent'), 1200)
  }
  return (
    <section id="guida" ref={ref} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-16">
        <div className="relative rounded-[2.5rem] bg-primary overflow-hidden px-6 py-14 sm:p-14 lg:p-20 text-white">
          <img src={IMG.lemons} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-luminosity" />
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="guide-reveal eyebrow text-accent flex items-center gap-3"><span className="h-px w-8 bg-accent/60" />Gratis · Free</p>
              <h2 className="guide-reveal mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02]">
                The full Italian <span className="font-serif italic font-normal text-accent">greetings guide.</span>
              </h2>
              <p className="guide-reveal mt-6 text-white/80 text-base sm:text-lg leading-relaxed max-w-lg">
                Learn the basic Italian greetings with useful examples and explanations, and listen to the pronunciation too.
                You’ll also get <em>scopri con italianando</em>: five things you should know about Italy and Italian, every week.
              </p>

              {state === 'sent' ? (
                <div className="guide-reveal mt-9 rounded-3xl bg-white text-ink p-6 flex gap-4 items-start max-w-lg" role="status">
                  <CheckCircle2 className="h-6 w-6 text-leaf shrink-0" />
                  <div>
                    <p className="font-display font-bold text-lg">Evviva! Check your inbox.</p>
                    <p className="text-sm text-muted mt-1">Your guide is on its way. Look in your spam folder too, just in case.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="guide-reveal mt-9 grid sm:grid-cols-[1fr_1.3fr] gap-3 max-w-lg">
                  <label className="sr-only" htmlFor="g-name">First name</label>
                  <input id="g-name" required placeholder="First name" className={inputCls} autoComplete="given-name" />
                  <label className="sr-only" htmlFor="g-email">Email</label>
                  <input id="g-email" type="email" required placeholder="you@email.com" className={inputCls} autoComplete="email" />
                  <button disabled={state === 'sending'}
                    className="magnetic-btn sm:col-span-2 inline-flex justify-center items-center gap-2 bg-accent text-ink px-6 py-4 rounded-2xl font-bold shadow-lg shadow-deep/20 disabled:opacity-70">
                    {state === 'sending' ? 'Sending…' : <>I want this! <ArrowRight className="h-4 w-4" /></>}
                  </button>
                  <p className="sm:col-span-2 text-xs text-white/60">No spam, ever. One email a week, unsubscribe in one click.</p>
                </form>
              )}
            </div>
            <div className="guide-reveal relative">
              <img src={IMG.guide} alt="The italianando full greetings guide, a 20-page PDF with audio" loading="lazy" className="w-full max-w-md mx-auto rounded-3xl shadow-2xl shadow-deep/40 rotate-[2deg]" />
              <span className="absolute -top-4 left-2 sm:left-8 bg-accent text-ink font-hand text-2xl px-4 py-1 rounded-full rotate-[-6deg] shadow-lg">20 pagine + audio!</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   7. Contact form (with voice note upload)
---------------------------------------------------------------- */
function Field({ label, htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="eyebrow text-muted">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  )
}

function Contact() {
  const ref = useReveal('.contact-reveal')
  const [state, setState] = useState('idle')
  const [file, setFile] = useState(null)
  const [drag, setDrag] = useState(false)
  const fileInput = useRef(null)
  const pick = (f) => { if (f) setFile(f) }
  const submit = (e) => {
    e.preventDefault()
    setState('sending')
    // TODO(francesca): connect to a form backend. Demo only: nothing is stored or sent.
    setTimeout(() => setState('sent'), 1400)
  }
  const fieldCls = 'w-full rounded-2xl border border-divider bg-background px-4 py-3 text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition'

  return (
    <section id="contatti" ref={ref} className="relative py-24 sm:py-32 bg-surface border-t border-divider">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 contact-reveal">
          <Eyebrow>Scrivimi</Eyebrow>
          <h2 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-[1.04]">
            A question, an idea, <span className="font-serif italic font-normal text-primary">or just ciao?</span>
          </h2>
          <p className="mt-6 text-muted text-base sm:text-lg leading-relaxed">
            Ask about a word you heard, suggest a topic for the podcast, or propose a collaboration. Brave? Attach a voice note
            of you speaking Italian.
          </p>
          <div className="mt-10 space-y-4">
            <a href={`mailto:${LINKS.email}`} className="flex items-center gap-4 rounded-2xl border border-divider bg-background p-4 hover:border-primary/40 transition">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Mail className="h-5 w-5" /></span>
              <span className="min-w-0">
                <span className="block eyebrow text-muted">Email</span>
                <span className="block font-medium truncate">{LINKS.email}</span>
              </span>
            </a>
            <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-divider bg-background p-4 hover:border-primary/40 transition">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageCircle className="h-5 w-5" /></span>
              <span>
                <span className="block eyebrow text-muted">Instagram DM</span>
                <span className="block font-medium">@italianandoit</span>
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 contact-reveal">
          {state === 'sent' ? (
            <div className="h-full min-h-[420px] rounded-[2rem] quaderno border border-divider flex flex-col items-center justify-center text-center p-10" role="status">
              <span className="text-5xl">🍋</span>
              <p className="mt-5 font-display font-extrabold text-3xl">Grazie mille!</p>
              <p className="mt-2 text-muted max-w-sm">Your message has been sent. Francesca will reply as soon as she can. A presto!</p>
              <button onClick={() => { setState('idle'); setFile(null) }} className="mt-6 text-sm font-semibold text-primary hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} className="rounded-[2rem] bg-background border border-divider p-6 sm:p-10 grid sm:grid-cols-2 gap-5">
              <Field label="Name" htmlFor="c-name"><input id="c-name" required className={fieldCls} placeholder="Come ti chiami?" autoComplete="name" /></Field>
              <Field label="Email" htmlFor="c-email"><input id="c-email" type="email" required className={fieldCls} placeholder="you@email.com" autoComplete="email" /></Field>
              <Field label="Learning from" htmlFor="c-country"><input id="c-country" className={fieldCls} placeholder="e.g. Toronto, Canada" autoComplete="country-name" /></Field>
              <Field label="Your Italian" htmlFor="c-level">
                <select id="c-level" className={fieldCls} defaultValue="">
                  <option value="" disabled>Choose one</option>
                  <option>Just starting (ciao!)</option>
                  <option>I get by (un po’)</option>
                  <option>I can chat (abbastanza bene)</option>
                  <option>Fluent-ish (quasi madrelingua)</option>
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Message" htmlFor="c-msg"><textarea id="c-msg" required rows={4} className={`${fieldCls} resize-none`} placeholder="Scrivi qui… (English is fine too!)" /></Field>
              </div>
              <div className="sm:col-span-2">
                <span className="eyebrow text-muted">Voice note (optional)</span>
                <div
                  onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]) }}
                  onClick={() => fileInput.current?.click()}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.current?.click() } }}
                  role="button" tabIndex={0}
                  className={`mt-2 rounded-2xl border-2 border-dashed p-6 flex items-center gap-4 cursor-pointer transition ${drag ? 'border-primary bg-primary/5' : 'border-divider hover:border-primary/40'}`}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/30 text-ink shrink-0">
                    {file ? <FileAudio className="h-5 w-5" /> : <Upload className="h-5 w-5" />}
                  </span>
                  {file ? (
                    <span className="flex-1 min-w-0 flex items-center justify-between gap-3">
                      <span className="truncate text-sm font-medium">{file.name}</span>
                      <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null) }} aria-label="Remove file" className="text-muted hover:text-ink"><X className="h-4 w-4" /></button>
                    </span>
                  ) : (
                    <span className="text-sm text-muted">Drop an audio file here or <span className="text-primary font-semibold">browse</span>. Say a few sentences in Italian!</span>
                  )}
                  <input ref={fileInput} type="file" accept="audio/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
                </div>
              </div>
              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-muted max-w-xs">By sending this you agree to the <Link to="/privacy" className="underline">privacy policy</Link>. Your details are only used to reply.</p>
                <button disabled={state === 'sending'} className="magnetic-btn inline-flex justify-center items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-semibold shadow-lg shadow-primary/25 disabled:opacity-70">
                  {state === 'sending' ? 'Sending…' : <>Send message <ArrowRight className="h-4 w-4" /></>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Support strip: Buy me a cappuccino
---------------------------------------------------------------- */
function CoffeeStrip() {
  return (
    <section className="relative bg-accent">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <span className="text-5xl" aria-hidden="true">☕</span>
          <div>
            <p className="font-display font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">Ti piace italianando? Offrimi un caffè.</p>
            <p className="text-ink/70 mt-1">Or a cappuccino. Leave your Instagram handle and Francesca will tag you next time she has one.</p>
          </div>
        </div>
        <a href={LINKS.coffee} target="_blank" rel="noreferrer" className="magnetic-btn shrink-0 inline-flex items-center gap-2 bg-ink text-white px-6 py-3.5 rounded-full font-semibold">
          <Coffee className="h-4 w-4" /> Buy me a coffee
        </a>
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    document.title = 'italianando | Learn Italian & discover Italy with Francesca'
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => clearTimeout(id)
  }, [])
  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <WordMarquee />
        <Features />
        <Pillars />
        <Percorso />
        <PodcastPlayer />
        <DiscoverGrid />
        <About />
        <Trust />
        <GuideCta />
        <Contact />
        <CoffeeStrip />
      </main>
      <Footer />
    </div>
  )
}
