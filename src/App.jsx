import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'

/* --- Dane firmy ------------------------------------------------------------
   UWAGA: numer telefonu jest PLACEHOLDEREM. Podmień PHONE_DISPLAY / PHONE_TEL
   na prawdziwy numer firmy przed publikacją.                                */
const PHONE_DISPLAY = '000 000 000'
const PHONE_TEL = '+48000000000'
const ADDRESS = 'Konrada Bielskiego 3/5, 20-153 Lublin'
const MAPS_URL =
  'https://maps.google.com/maps?q=Osuszanie+po+zalaniu+24H+Lublin,+Konrada+Bielskiego+3/5,+20-153+Lublin'

/* --- Ikony (inline SVG, bez zależności) ----------------------------------- */
const Icon = {
  Phone: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Drop: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 2.5S5.5 9.5 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2.5 12 2.5z" />
    </svg>
  ),
  Fan: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="2" />
      <path d="M12 10c0-3 1-6 4-6 2 0 3 2 2 4-1 1.5-3.5 2-6 2M12 14c0 3-1 6-4 6-2 0-3-2-2-4 1-1.5 3.5-2 6-2M14 12c3 0 6-1 6-4 0-2-2-3-4-2-1.5 1-2 3.5-2 6M10 12c-3 0-6 1-6 4 0 2 2 3 4 2 1.5-1 2-3.5 2-6" />
    </svg>
  ),
  Gauge: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z" opacity=".25" />
      <path d="M3.5 15a9 9 0 0 1 17 0" />
      <path d="M12 13l4-3" />
    </svg>
  ),
  Shield: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  Bolt: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" />
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  Home: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
    </svg>
  ),
  Bug: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M8 2l1.5 2.5M16 2l-1.5 2.5" />
      <rect x="7" y="6" width="10" height="12" rx="5" />
      <path d="M2 12h5M17 12h5M3 7l3 2M21 7l-3 2M3 17l3-2M21 17l-3-2M12 6v12" />
    </svg>
  ),
  Pin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 21s7-6.5 7-11a7 7 0 0 0-14 0c0 4.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  ),
}

/* --- Elementy pomocnicze --------------------------------------------------- */
function Kicker({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-blood font-display font-700 tracking-[0.2em] uppercase text-sm">
      <span className="h-px w-8 bg-blood" />
      {children}
    </span>
  )
}

function CallButton({ className = '', label = `Zadzwoń ${PHONE_DISPLAY}` }) {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      className={`group inline-flex items-center gap-3 rounded-sm bg-blood px-6 py-4 font-display font-800 uppercase tracking-wide text-white transition hover:bg-blood-bright animate-pulseRing ${className}`}
    >
      <Icon.Phone className="h-5 w-5" />
      {label}
    </a>
  )
}

/* --- Sekcje ---------------------------------------------------------------- */
function TopBar() {
  return (
    <div className="hazard-stripes">
      <div className="bg-ink/85">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2 text-sm">
          <span className="font-display font-700 uppercase tracking-widest text-white">
            Awaria? Zalanie? <span className="text-blood">Dzwoń o każdej porze</span>
          </span>
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 font-700 text-white hover:text-blood-bright">
            <Icon.Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [
    ['#uslugi', 'Usługi'],
    ['#proces', 'Jak działamy'],
    ['#dlaczego', 'Dlaczego my'],
    ['#obszar', 'Obszar'],
    ['#kontakt', 'Kontakt'],
  ]
  return (
    <header className="sticky top-0 z-50 border-b border-ink-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-sm bg-blood text-white">
            <Icon.Drop className="h-6 w-6" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-800 uppercase tracking-wide text-white">
              Osuszanie 24H
            </span>
            <span className="block text-xs font-600 uppercase tracking-[0.25em] text-blood">Lublin</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="text-sm font-600 uppercase tracking-wide text-neutral-300 transition hover:text-blood-bright">
              {label}
            </a>
          ))}
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 rounded-sm bg-blood px-4 py-2 text-sm font-display font-800 uppercase tracking-wide text-white transition hover:bg-blood-bright">
            <Icon.Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
        </nav>

        <button onClick={() => setOpen((o) => !o)} className="md:hidden text-white" aria-label="Menu">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink-line bg-ink-soft px-5 py-4 md:hidden">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block py-2 font-600 uppercase tracking-wide text-neutral-200">
              {label}
            </a>
          ))}
          <CallButton className="mt-3 w-full justify-center" />
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #e11414 0, transparent 40%), radial-gradient(circle at 85% 60%, #e11414 0, transparent 45%)',
        }}
      />
      <div className="pointer-events-none absolute -right-24 top-10 select-none font-display text-[22vw] font-800 leading-none text-stroke md:text-[16vw]">
        24H
      </div>

      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="max-w-3xl">
          <Kicker>Całodobowe pogotowie osuszające · Lublin i okolice</Kicker>
          <h1 className="mt-6 font-display text-5xl font-800 uppercase leading-[0.95] text-white sm:text-6xl md:text-7xl">
            Zalało Cię?
            <br />
            <span className="text-blood">Osuszymy to</span> zanim
            <br className="hidden sm:block" /> zdąży zagrzybić.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-300">
            Awaryjne osuszanie po zalaniu mieszkań, domów, piwnic i lokali usługowych.
            Profesjonalny sprzęt, pomiar wilgotności i pełna dokumentacja pod
            ubezpieczyciela. Reagujemy o każdej porze — także w nocy i w weekend.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <CallButton label={`Zadzwoń teraz · ${PHONE_DISPLAY}`} />
            <a href="#uslugi" className="inline-flex items-center gap-2 rounded-sm border border-ink-line px-6 py-4 font-display font-800 uppercase tracking-wide text-white transition hover:border-blood hover:text-blood-bright">
              Zakres usług
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-neutral-400">
            <span className="inline-flex items-center gap-2"><Icon.Bolt className="h-4 w-4 text-blood" /> Szybki dojazd</span>
            <span className="inline-flex items-center gap-2"><Icon.Clock className="h-4 w-4 text-blood" /> Dostępni 24/7/365</span>
            <span className="inline-flex items-center gap-2"><Icon.Shield className="h-4 w-4 text-blood" /> Rozliczenie z ubezpieczycielem</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    ['24/7', 'Gotowość przez całą dobę'],
    ['<60 min', 'Cel czasu reakcji w Lublinie'],
    ['100%', 'Pomiar wilgotności i kontrola'],
    ['0 zł', 'Wycena i dojazd na miejsce'],
  ]
  return (
    <section className="border-y border-ink-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-ink-line md:grid-cols-4">
        {stats.map(([n, l]) => (
          <div key={l} className="px-5 py-8 text-center">
            <div className="font-display text-4xl font-800 text-blood md:text-5xl">{n}</div>
            <div className="mt-2 text-sm text-neutral-400">{l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Services() {
  const items = [
    [Icon.Drop, 'Osuszanie po zalaniu', 'Mieszkania, domy, piwnice i lokale. Usuwamy wodę i wilgoć z posadzek, ścian oraz stropów.'],
    [Icon.Fan, 'Osuszanie budowlane', 'Osuszanie zawilgoconych murów, jastrychów i przegród — także po pracach budowlanych.'],
    [Icon.Gauge, 'Pomiar wilgotności', 'Precyzyjne pomiary wilgometrem i kamerą termowizyjną. Wiemy dokładnie, co i jak długo suszyć.'],
    [Icon.Bug, 'Osuszanie międzystropowe', 'Dotarcie do wody uwięzionej w warstwach podłogi bez zbędnego kucia i demolki.'],
    [Icon.Home, 'Likwidacja skutków zalań', 'Kompleksowe ogarnięcie sytuacji po awarii — od odpompowania po przywrócenie stanu.'],
    [Icon.Shield, 'Dokumentacja szkody', 'Protokół, zdjęcia i pomiary pod zgłoszenie do ubezpieczyciela. Pomagamy w formalnościach.'],
  ]
  return (
    <section id="uslugi" className="bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Kicker>Zakres usług</Kicker>
          <h2 className="mt-5 font-display text-4xl font-800 uppercase leading-tight text-white md:text-5xl">
            Kompleksowe osuszanie <span className="text-blood">od A do Z</span>
          </h2>
          <p className="mt-4 text-neutral-400">
            Zajmujemy się całym procesem — od pierwszej interwencji przy awarii po
            całkowite wysuszenie i zabezpieczenie przed pleśnią.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([I, title, desc]) => (
            <div key={title} className="group bg-ink-card p-7 transition hover:bg-ink-soft">
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-sm bg-blood/10 text-blood transition group-hover:bg-blood group-hover:text-white">
                <I className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-700 uppercase tracking-wide text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    ['01', 'Telefon', 'Dzwonisz o dowolnej porze. Zbieramy informacje i wyruszamy na miejsce.'],
    ['02', 'Ocena i pomiar', 'Lokalizujemy źródło wilgoci, mierzymy zawilgocenie i ustalamy plan działania.'],
    ['03', 'Osuszanie', 'Rozstawiamy osuszacze i nagrzewnice. Monitorujemy postęp aż do skutku.'],
    ['04', 'Odbiór i protokół', 'Kontrolny pomiar, uprzątnięcie i dokumentacja gotowa dla ubezpieczyciela.'],
  ]
  return (
    <section id="proces" className="relative bg-ink-soft py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Kicker>Jak działamy</Kicker>
          <h2 className="mt-5 font-display text-4xl font-800 uppercase leading-tight text-white md:text-5xl">
            Cztery kroki do <span className="text-blood">suchego wnętrza</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map(([n, title, desc]) => (
            <div key={n} className="relative rounded-sm border border-ink-line bg-ink p-6">
              <div className="font-display text-5xl font-800 text-blood/25">{n}</div>
              <h3 className="mt-2 font-display text-xl font-700 uppercase tracking-wide text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Why() {
  const points = [
    ['Reakcja o każdej porze', 'Zalania nie wybierają godzin. My też nie — działamy w nocy, w niedziele i święta.'],
    ['Profesjonalny sprzęt', 'Osuszacze kondensacyjne, nagrzewnice, kamera termowizyjna i mierniki wilgotności.'],
    ['Bez zbędnej demolki', 'Suszymy metodą docierającą do wilgoci w przegrodach, minimalizując kucie i straty.'],
    ['Wsparcie przy ubezpieczeniu', 'Rzetelny protokół i dokumentacja fotograficzna ułatwiają uzyskanie odszkodowania.'],
    ['Lokalnie z Lublina', 'Znamy teren, jesteśmy blisko — dlatego dojeżdżamy naprawdę szybko.'],
    ['Uczciwa wycena', 'Jasne warunki ustalane przed rozpoczęciem prac. Bez ukrytych kosztów.'],
  ]
  return (
    <section id="dlaczego" className="bg-ink py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Kicker>Dlaczego my</Kicker>
          <h2 className="mt-5 font-display text-4xl font-800 uppercase leading-tight text-white md:text-5xl">
            Woda nie czeka.
            <br />
            <span className="text-blood">My reagujemy natychmiast.</span>
          </h2>
          <p className="mt-5 text-neutral-400">
            Każda godzina zwłoki to głębsza wilgoć w murach i rosnące ryzyko pleśni.
            Dlatego stawiamy na szybkość, konkret i pełną transparentność.
          </p>
          <CallButton className="mt-8" />
        </div>

        <div className="grid gap-px overflow-hidden rounded-sm border border-ink-line bg-ink-line sm:grid-cols-2">
          {points.map(([t, d]) => (
            <div key={t} className="bg-ink-card p-6">
              <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-blood text-white">
                <Icon.Check className="h-4 w-4" />
              </div>
              <h3 className="font-display text-lg font-700 uppercase tracking-wide text-white">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Area() {
  const places = ['Lublin', 'Świdnik', 'Lubartów', 'Łęczna', 'Bełżyce', 'Nałęczów', 'Piaski', 'Bychawa', 'okolice do 40 km']
  return (
    <section id="obszar" className="border-y border-ink-line bg-ink-soft py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <Kicker>Obszar działania</Kicker>
            <h2 className="mt-5 font-display text-4xl font-800 uppercase leading-tight text-white md:text-5xl">
              Lublin i cały <span className="text-blood">powiat</span>
            </h2>
          </div>
          <p className="max-w-md text-neutral-400">
            Bazujemy w Lublinie przy Konrada Bielskiego 3/5. Dojeżdżamy do miasta i
            okolicznych miejscowości — im bliżej, tym szybciej jesteśmy na miejscu.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {places.map((p) => (
            <span key={p} className="inline-flex items-center gap-2 rounded-sm border border-ink-line bg-ink px-4 py-2 text-sm font-600 text-neutral-200">
              <Icon.Pin className="h-4 w-4 text-blood" /> {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section id="kontakt" className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-2 hazard-stripes" />
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 rounded-sm border border-ink-line bg-ink-card p-8 md:grid-cols-2 md:p-12">
          <div>
            <Kicker>Kontakt · 24H</Kicker>
            <h2 className="mt-5 font-display text-4xl font-800 uppercase leading-tight text-white md:text-5xl">
              Masz zalanie?
              <br />
              <span className="text-blood">Zadzwoń już teraz.</span>
            </h2>
            <p className="mt-4 text-neutral-400">
              Nie czekaj do rana — im szybciej zaczniemy suszyć, tym mniejsze straty.
              Telefon czynny całą dobę, przez cały rok.
            </p>
            <div className="mt-8">
              <CallButton label={`Zadzwoń · ${PHONE_DISPLAY}`} />
            </div>
          </div>

          <div className="grid gap-4 self-center">
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-4 rounded-sm border border-ink-line bg-ink p-5 transition hover:border-blood">
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-blood text-white"><Icon.Phone className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-widest text-neutral-500">Telefon 24/7</span>
                <span className="font-display text-2xl font-800 text-white">{PHONE_DISPLAY}</span>
              </span>
            </a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-sm border border-ink-line bg-ink p-5 transition hover:border-blood">
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-blood text-white"><Icon.Pin className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-widest text-neutral-500">Adres</span>
                <span className="font-600 text-white">{ADDRESS}</span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-sm border border-ink-line bg-ink p-5">
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-blood text-white"><Icon.Clock className="h-5 w-5" /></span>
              <span>
                <span className="block text-xs uppercase tracking-widest text-neutral-500">Godziny</span>
                <span className="font-600 text-white">Całodobowo · 7 dni w tygodniu</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-ink-line bg-ink-soft">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-neutral-500 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-sm bg-blood text-white"><Icon.Drop className="h-5 w-5" /></span>
          <span className="font-display text-lg font-800 uppercase tracking-wide text-white">Osuszanie 24H Lublin</span>
        </div>
        <p className="text-center md:text-right">
          {ADDRESS} · tel. {PHONE_DISPLAY}
          <br />
          © {new Date().getFullYear()} Osuszanie po zalaniu 24H Lublin. Wszelkie prawa zastrzeżone.
        </p>
      </div>
    </footer>
  )
}

/* --- Sticky mobilny CTA ---------------------------------------------------- */
function StickyCall() {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-sm bg-blood py-4 font-display font-800 uppercase tracking-wide text-white shadow-lg animate-pulseRing md:hidden"
    >
      <Icon.Phone className="h-5 w-5" /> Zadzwoń — pomoc 24H
    </a>
  )
}

function Home() {
  return (
    <div className="min-h-screen bg-ink">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Process />
        <Why />
        <Area />
        <CTA />
      </main>
      <Footer />
      <StickyCall />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}
