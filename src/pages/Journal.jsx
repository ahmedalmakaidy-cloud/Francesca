import { useEffect, useMemo, useState } from 'react'
import { Search, ArrowUpRight, Headphones } from 'lucide-react'
import { Navbar, Footer } from '../components/Shell.jsx'
import POSTS from '../data/posts.json'
import { IMG } from '../data/site.js'

const FALLBACK = [IMG.vicolo, IMG.piazza, IMG.lemonTree, IMG.lemons]

const TOPICS = [
  { key: 'all', label: 'Tutto' },
  { key: 'Language', label: 'Lingua' },
  { key: 'Culture', label: 'Cultura' },
  { key: 'Places', label: 'Luoghi' },
  { key: 'Lifestyle', label: 'Vita' },
  { key: 'audio', label: 'Con audio' },
]

export default function Journal() {
  const [q, setQ] = useState('')
  const [topic, setTopic] = useState('all')
  useEffect(() => { window.scrollTo(0, 0); document.title = 'The Journal | italianando' }, [])

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return POSTS
      .filter((p) => topic === 'all' || (topic === 'audio' ? p.audio : p.cats.includes(topic)))
      .filter((p) => !needle || (p.title + ' ' + p.excerpt).toLowerCase().includes(needle))
  }, [q, topic])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar overHero={false} />
      <main className="pt-36 pb-24">
        <header className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <p className="eyebrow text-primary flex items-center gap-3"><span className="h-px w-8 bg-primary/50" />Il Journal · dal 2020</p>
          <h1 className="mt-5 font-display font-extrabold text-5xl sm:text-7xl tracking-tight leading-[0.98]">
            Every article and episode, <span className="font-serif italic font-normal text-primary">in one place.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-muted text-lg leading-relaxed">
            {POSTS.length} free posts about Italian words, expressions, traditions and places. Most come with a podcast episode
            you can listen to.
          </p>

          <div className="mt-10 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-6 px-6 sm:mx-0 sm:px-0 sm:flex-wrap">
              {TOPICS.map((t) => (
                <button key={t.key} onClick={() => setTopic(t.key)} aria-pressed={topic === t.key}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium border transition ${topic === t.key ? 'bg-primary text-white border-primary' : 'bg-surface border-divider hover:border-ink/30'}`}>
                  {t.label}
                </button>
              ))}
            </div>
            <label className="relative block lg:w-80">
              <span className="sr-only">Search the journal</span>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca… caffè, Napoli, sagra"
                className="w-full rounded-full border border-divider bg-surface pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/40" />
            </label>
          </div>
          <p className="mt-4 font-mono text-xs text-muted">{list.length} post</p>
        </header>

        <div className="mt-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p) => (
            <a key={p.id} href={p.link} target="_blank" rel="noreferrer"
              className="group rounded-3xl bg-surface border border-divider overflow-hidden flex flex-col hover:shadow-xl hover:shadow-ink/5 transition-shadow">
              {p.local ? (
                <div className="relative aspect-[16/10] overflow-hidden bg-background">
                  <img src={p.local} alt="" loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
              ) : (
                <div className="relative aspect-[16/10] overflow-hidden flex items-center justify-center p-6 bg-deep">
                  <img src={FALLBACK[p.id % FALLBACK.length]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" />
                  <span className="relative reel-tag text-lg text-center leading-tight max-w-[90%]">{p.title.replace(/\s*\/?\s*Instagram Series/, '')}</span>
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                    {new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  {p.audio && <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full"><Headphones className="h-3 w-3" />Audio</span>}
                </div>
                <h2 className="mt-2 font-display font-bold text-xl leading-snug group-hover:text-primary transition-colors">{p.title}</h2>
                {p.excerpt && <p className="mt-2 text-sm text-muted line-clamp-3 flex-1">{p.excerpt}</p>}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">{p.audio ? 'Ascolta e leggi' : 'Leggi'} <ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </a>
          ))}
        </div>
        {!list.length && <p className="text-center text-muted mt-16">Nessun risultato. Prova un’altra parola!</p>}
      </main>
      <Footer />
    </div>
  )
}
