import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Menu, X, Youtube, Instagram, Facebook, Headphones, Coffee, Mail, Music2 } from 'lucide-react'
import { LINKS } from '../data/site.js'

export const NAV_LINKS = [
  { label: 'How it works', href: '/#metodo' },
  { label: 'Podcast', href: '/#podcast' },
  { label: 'Discover Italy', href: '/#scopri' },
  { label: 'About', href: '/#chi-sono' },
  { label: 'Journal', href: '/journal' },
]

/* The italianando lockup: the speech-bubble bracket from her logo around "ita" */
export function LogoMark({ light = false, size = 'md' }) {
  const big = size === 'lg'
  const stroke = light ? '#FFFFFF' : '#1272D3'
  return (
    <span className={`flex items-center ${big ? 'text-[34px]' : 'text-[23px]'} font-display font-extrabold tracking-tight leading-none ${light ? 'text-white' : 'text-ink'} transition-colors`}>
      <span className="relative inline-block mr-[0.08em] px-[0.2em] pt-[0.16em] pb-[0.2em]">
        <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 4 4 H 96 V 50 H 26 L 8 66 V 50 H 4 Z" fill="none" stroke={stroke} strokeWidth="5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="relative">ita</span>
      </span>
      <span>lianando</span>
      <span className="ml-1 h-[0.26em] w-[0.26em] rounded-full bg-accent self-end mb-[0.12em]" />
    </span>
  )
}

export function Navbar({ overHero = true }) {
  const [scrolled, setScrolled] = useState(!overHero)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!overHero) return
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [overHero])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const light = !scrolled

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-6xl rounded-full pl-5 pr-2.5 sm:pl-6 py-2.5 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-ink/5' : 'bg-transparent'
        }`}
        aria-label="Main"
      >
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="italianando, home"><LogoMark light={light} /></Link>
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={`lift-on-hover inline-block text-sm font-medium ${light ? 'text-white/85 hover:text-white' : 'text-ink/75 hover:text-ink'} transition-colors`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a
              href="/#guida"
              className="magnetic-btn hidden sm:inline-flex items-center gap-2 bg-accent text-ink px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-accent/25"
            >
              Free greetings guide <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
            <button
              onClick={() => setOpen(true)}
              className={`lg:hidden flex h-10 w-10 items-center justify-center rounded-full ${light ? 'text-white bg-white/10' : 'text-ink bg-ink/5'}`}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-[70] bg-deep/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
        role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <LogoMark light />
          <button onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>
        <ul className="px-6 mt-14 space-y-2">
          {NAV_LINKS.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-3 border-b border-white/10 text-white">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span className="font-display font-semibold text-3xl">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="px-6 mt-10">
          <a href="/#guida" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="magnetic-btn flex justify-center items-center gap-2 bg-accent text-ink px-6 py-4 rounded-full font-bold">
            Get the free greetings guide <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="mt-6 font-serif italic text-white/50 text-2xl text-center">“A presto!” · Francesca</p>
        </div>
      </div>
    </>
  )
}

const SOCIALS = [
  { icon: Instagram, href: LINKS.instagram, label: 'Instagram' },
  { icon: Youtube, href: LINKS.youtube, label: 'YouTube' },
  { icon: Music2, href: LINKS.tiktok, label: 'TikTok' },
  { icon: Headphones, href: LINKS.spotify, label: 'Podcast on Spotify' },
  { icon: Facebook, href: LINKS.facebook, label: 'Facebook' },
]

export function Footer() {
  return (
    <footer className="relative bg-deep text-white overflow-hidden">
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-24 pb-10">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <LogoMark light size="lg" />
            <p className="mt-6 font-serif italic text-3xl text-white/85 max-w-sm leading-snug">
              Learn Italian and discover Italy, one word at a time.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-white/5 border border-white/10 px-4 py-2">
              <span className="relative h-2 w-2 rounded-full bg-accent ring-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">A new word a day · on Instagram</span>
            </div>
            <div className="mt-8 flex gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-primary hover:border-primary transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow text-white/40">Start free</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><a className="hover:text-accent" href="/#guida">Greetings guide (PDF)</a></li>
              <li><a className="hover:text-accent" href={LINKS.newsletter} target="_blank" rel="noreferrer">Weekly newsletter</a></li>
              <li><a className="hover:text-accent" href={LINKS.instagram} target="_blank" rel="noreferrer">A word a day</a></li>
              <li><a className="hover:text-accent" href={LINKS.youtube} target="_blank" rel="noreferrer">Vlogs on YouTube</a></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-white/40">Read &amp; listen</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><Link className="hover:text-accent" to="/journal">The Journal</Link></li>
              <li><a className="hover:text-accent" href={LINKS.spotify} target="_blank" rel="noreferrer">Podcast · Spotify</a></li>
              <li><a className="hover:text-accent" href={LINKS.deezer} target="_blank" rel="noreferrer">Podcast · Deezer</a></li>
              <li><a className="hover:text-accent" href={LINKS.pinterest} target="_blank" rel="noreferrer">Vocab sheets · Pinterest</a></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-white/40">Francesca</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><a className="hover:text-accent" href="/#chi-sono">About me</a></li>
              <li><a className="hover:text-accent inline-flex items-center gap-2" href={`mailto:${LINKS.email}`}><Mail className="h-3.5 w-3.5" />Write to me</a></li>
              <li><a className="hover:text-accent inline-flex items-center gap-2" href={LINKS.coffee} target="_blank" rel="noreferrer"><Coffee className="h-3.5 w-3.5" />Buy me a cappuccino</a></li>
              <li><a className="hover:text-accent" href={LINKS.twitch} target="_blank" rel="noreferrer">Live on Twitch</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between text-xs text-white/45">
          <p>© {new Date().getFullYear()} italianando · Francesca Francario. Fatto con 🍋 e tanto amore per l’Italia.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
