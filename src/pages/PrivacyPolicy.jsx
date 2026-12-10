import { useEffect } from 'react'
import { Navbar, Footer } from '../components/Shell.jsx'

// TODO(francesca): placeholder, replace with the real privacy text (italianando.com already has one) before launch.
export default function PrivacyPolicy() {
  useEffect(() => { window.scrollTo(0, 0); document.title = 'Privacy | italianando' }, [])
  return (
    <div>
      <Navbar overHero={false} />
      <main className="pt-36 pb-24 max-w-3xl mx-auto px-6">
        <p className="eyebrow text-primary">Legal</p>
        <h1 className="mt-4 font-display font-extrabold text-5xl tracking-tight">Privacy</h1>
        <div className="mt-8 space-y-4 text-muted leading-relaxed">
          <p>This page is a placeholder for the privacy text of italianando.</p>
          <p>The forms on this preview site are a demo and do not store or send any data.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
