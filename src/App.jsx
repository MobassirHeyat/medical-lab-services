import { useEffect, useRef, useState } from 'react'
import {
  Droplet,
  FlaskConical,
  HeartPulse,
  Pill,
  ClipboardCheck,
  Home,
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
} from 'lucide-react'
import HowWeReviewSection from './components/Review.jsx'

// Replace these client placeholders before deployment.
const LAB = {
  name: 'Medilab',
  city: 'Your City',
  address: '12 Main Road, Your City, State 000000',
  phone: '+91 98765 43210',
  phoneLink: '+919876543210',
  email: 'care@medilab.example',
  hours: 'Mon to Sat 7:00 AM to 8:00 PM, Sun 8:00 AM to 1:00 PM',
}

const nav = [
  { label: 'Tests', href: '#tests' },
  { label: 'Precision', href: '#precision' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

const tests = [
  { id: 'blood', icon: Droplet, name: 'Blood Tests', desc: 'CBC, sugar, lipid profile, thyroid and more.' },
  { id: 'urine', icon: FlaskConical, name: 'Urine Tests', desc: 'Routine and culture tests with fast results.' },
  { id: 'heart', icon: HeartPulse, name: 'Heart Checkup', desc: 'ECG, cholesterol and cardiac risk panels.' },
  { id: 'vitamin', icon: Pill, name: 'Vitamin Panels', desc: 'Vitamin D, B12, iron and calcium levels.' },
  { id: 'full-body', icon: ClipboardCheck, name: 'Full Body Checkup', desc: 'A complete package of 70+ tests in one visit.' },
  { id: 'home', icon: Home, name: 'Home Collection', desc: 'We come to you. Safe, clean and on time.' },
]

const pricing = [
  {
    id: 'blood',
    category: 'Blood tests',
    items: [
      { name: 'Complete Blood Count (CBC)', price: '₹300' },
      { name: 'Blood Sugar (Fasting)', price: '₹100' },
      { name: 'HbA1c', price: '₹450' },
      { name: 'Lipid Profile', price: '₹600' },
      { name: 'Thyroid Profile (T3, T4, TSH)', price: '₹550' },
      { name: 'Liver Function Test', price: '₹700' },
      { name: 'Kidney Function Test', price: '₹650' },
    ],
  },
  {
    id: 'urine',
    category: 'Urine tests',
    items: [
      { name: 'Urine Routine', price: '₹150' },
      { name: 'Urine Culture', price: '₹500' },
      { name: 'Urine Microalbumin', price: '₹400' },
    ],
  },
  {
    id: 'heart',
    category: 'Heart checkup',
    items: [
      { name: 'ECG', price: '₹300' },
      { name: 'Total Cholesterol', price: '₹250' },
      { name: 'Cardiac Risk Panel', price: '₹1200' },
    ],
  },
  {
    id: 'vitamin',
    category: 'Vitamin panels',
    items: [
      { name: 'Vitamin D', price: '₹900' },
      { name: 'Vitamin B12', price: '₹800' },
      { name: 'Iron Studies', price: '₹750' },
      { name: 'Calcium', price: '₹250' },
    ],
  },
  {
    id: 'full-body',
    category: 'Full body checkup',
    items: [
      { name: 'Basic (40+ tests)', price: '₹999' },
      { name: 'Advanced (70+ tests)', price: '₹1999' },
      { name: 'Executive (90+ tests)', price: '₹3499' },
    ],
  },
  {
    id: 'home',
    category: 'Home collection',
    items: [
      { name: 'Home sample collection', price: '₹100' },
      { name: 'Orders above ₹1000', price: 'Free' },
    ],
  },
]

const inputClass = 'w-full rounded-lg bg-white px-4 py-3 text-base text-slate-800 outline-none focus:ring-2 focus:ring-teal-300'

export default function App() {
  const [open, setOpen] = useState(false)
  const [activePrice, setActivePrice] = useState(null)
  const [mailDraftReady, setMailDraftReady] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const goToPricing = (id) => {
    document.getElementById(`price-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setActivePrice(id)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setActivePrice(null), 2500)
  }

  const submitCallback = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')
    const phone = form.get('phone')
    const test = form.get('test')
    const subject = encodeURIComponent(`Test callback request from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nTest needed: ${test}`)

    setMailDraftReady(true)
    window.location.href = `mailto:${LAB.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#" className="text-xl font-bold text-teal-600">{LAB.name}</a>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a key={item.label} href={item.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-teal-50 hover:text-teal-700">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 md:block">Book a test</a>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col border-t border-slate-100 px-4 pb-4 md:hidden">
            {nav.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="rounded-full px-4 py-3 font-medium text-slate-700 transition-colors duration-200 active:bg-teal-50 active:text-teal-700">
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-teal-600 px-5 py-3 text-center font-semibold text-white">Book a test</a>
          </nav>
        )}
      </header>

      <main>
        <section className="bg-gradient-to-b from-teal-50 to-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20 lg:py-24">
            <div>
              <p className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700">Trusted diagnostic lab in {LAB.city}</p>
              <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Blood tests, urine tests and health checkups in {LAB.city}
              </h1>
              <p className="mt-4 max-w-lg text-base text-slate-600 sm:text-lg">Accurate results, digital reports within 24 hours and home sample collection.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className="rounded-full bg-teal-600 px-6 py-3 text-center font-semibold text-white hover:bg-teal-700">Book a test</a>
                <a href={`tel:${LAB.phoneLink}`} className="rounded-full border border-teal-600 px-6 py-3 text-center font-semibold text-teal-700 hover:bg-teal-50">Call {LAB.phone}</a>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center sm:gap-4">
              {[['50k+', 'Happy patients'], ['24h', 'Report time'], ['100+', 'Tests offered']].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100 sm:p-6">
                  <p className="text-xl font-bold text-teal-600 sm:text-3xl">{value}</p>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tests" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 md:py-16">
          <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">Our tests in {LAB.city}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">Everything you need for a complete health picture.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {tests.map((test) => (
              <div key={test.name} className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-teal-50/60 hover:shadow-lg active:scale-[0.98] active:border-teal-300 active:bg-teal-50">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <test.icon size={24} strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:text-teal-700">{test.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{test.desc}</p>
                <div className="mt-auto flex justify-end pt-5">
                  <button type="button" onClick={() => goToPricing(test.id)} className="rounded-full border border-teal-600 bg-white px-4 py-2.5 text-sm font-semibold text-teal-700 transition-colors duration-300 hover:bg-teal-600 hover:text-white active:bg-teal-700 active:text-white">
                    View prices →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <HowWeReviewSection />

        <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 md:py-16">
          <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">Checkup prices in {LAB.city}</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">Clear prices for every test. Home sample collection is available for all of them.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pricing.map((group) => (
              <div key={group.category} id={`price-${group.id}`} className={`rounded-2xl border p-6 shadow-sm transition-colors duration-300 hover:border-teal-200 hover:bg-teal-50/60 ${activePrice === group.id ? 'border-teal-400 bg-teal-50 ring-2 ring-teal-300' : 'border-slate-100 bg-white'}`}>
                <h3 className="text-lg font-semibold text-teal-700">{group.category}</h3>
                <ul className="mt-3 divide-y divide-slate-100">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex items-start justify-between gap-4 py-3 text-sm">
                      <span className="text-slate-700">{item.name}</span>
                      <span className="shrink-0 font-semibold text-slate-900">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#contact" className="inline-block rounded-full bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700">Book a test</a>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-teal-600 py-14 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 text-white sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Book your test today</h2>
              <p className="mt-2 text-teal-100">Complete the form to open a pre-filled email to our lab team.</p>
              <address className="mt-8 space-y-4 not-italic">
                <p className="flex gap-3"><MapPin size={20} className="mt-0.5 shrink-0" /><span>{LAB.address}</span></p>
                <p className="flex gap-3"><Phone size={20} className="mt-0.5 shrink-0" /><a href={`tel:${LAB.phoneLink}`} className="hover:underline">{LAB.phone}</a></p>
                <p className="flex gap-3"><Mail size={20} className="mt-0.5 shrink-0" /><a href={`mailto:${LAB.email}`} className="break-all hover:underline">{LAB.email}</a></p>
                <p className="flex gap-3"><Clock size={20} className="mt-0.5 shrink-0" /><span>{LAB.hours}</span></p>
              </address>
            </div>
            <form onSubmit={submitCallback} className="grid gap-4 rounded-2xl bg-white/10 p-5 sm:p-6">
              <label htmlFor="name" className="sr-only">Your name</label>
              <input id="name" name="name" required autoComplete="name" placeholder="Your name" className={inputClass} />
              <label htmlFor="phone" className="sr-only">Phone number</label>
              <input id="phone" name="phone" required type="tel" autoComplete="tel" placeholder="Phone number" className={inputClass} />
              <label htmlFor="test" className="sr-only">Test needed</label>
              <select id="test" name="test" className={inputClass}>
                <option>Blood test</option>
                <option>Urine test</option>
                <option>Full body checkup</option>
                <option>Home collection</option>
              </select>
              <button type="submit" className="rounded-lg bg-white px-4 py-3 font-semibold text-teal-700 hover:bg-teal-50">Request callback by email</button>
              {mailDraftReady && (
                <p role="status" className="text-sm text-teal-50">Your email draft should now be open. Send it to complete the request.</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 py-8 text-sm text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <p>© {new Date().getFullYear()} {LAB.name} Diagnostics, {LAB.city}. All rights reserved.</p>
          <p>{LAB.phone}</p>
        </div>
      </footer>
    </div>
  )
}
