import { useRef, useEffect, useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import Navbar from './components/Navbar'
import ChatVoiceWidget from './components/ChatVoiceWidget'
import PlaceholderPage from './pages/PlaceholderPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import CareersPage from './pages/CareersPage'
import ExploreServicesPage from './pages/ExploreServicesPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import AboutPage from './pages/AboutPage'
import AnalyticsServicePage from './pages/AnalyticsServicePage'
import ChatbotServicePage from './pages/ChatbotServicePage'
import OmnichannelServicePage from './pages/OmnichannelServicePage'
import GenerativeAiIvrPage from './pages/GenerativeAiIvrPage'
import CustomCrmServicePage from './pages/CustomCrmServicePage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import TermsPage from './pages/TermsPage'
import FAQPage from './pages/FAQPage'
import JsonLd from './components/JsonLd'
import SeoHead from './components/SeoHead'
import FadeInSection from './components/FadeInSection'
import ContactForm from './components/ContactForm'
import TrustStats from './components/TrustStats'
import AiServicesFlipCards from './components/AiServicesFlipCards'
import { services } from './data/services'
import { TESTIMONIALS } from './data/testimonials'
import logo from './assets/Logo.png'
import apolloLogo from './assets/apollo_logo-removebg-preview.png'
import cloudNineLogo from './assets/cloude_nine_logo-removebg-preview.png'
import fortisLogo from './assets/fortis_logo-removebg-preview.png'
import resmedLogo from './assets/resmed_logo-removebg-preview.png'
import vishalLogo from './assets/vishial_maga_mart_logo-removebg-preview.png'
import bhartiLogo from './assets/bharti_retail_logo-removebg-preview.png'
import rainbowLogo from './assets/rainbow_hospitals_logo-removebg-preview.png'
import vytalsLogo from './assets/vytals_logo-removebg-preview.png'
import walmartLogo from './assets/walmart_logo-removebg-preview.png'
import nimritLogo from './assets/nimrit_bharat_logo-removebg-preview.png'

/* ─── HERO ─── */
function HeroSection() {
  const heroRef = useRef(null)

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white pt-24 pb-10 md:pt-28 md:pb-12">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.4]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      {/* Glow behind the collage graphic */}
      <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-[40vw] h-[40vw] max-w-[30rem] max-h-[30rem] bg-gradient-to-br from-ox/15 via-ob/10 to-transparent rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
        {/* Mobile: collage graphic above the text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:hidden mb-8"
        >
          <AiServicesFlipCards />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.15] tracking-tight text-slate-900"
          >
            <span>AI-Powered Customer Experience Solutions</span><br />
            <span className="sm:whitespace-nowrap bg-gradient-to-r from-ox via-purple-500 to-ob bg-clip-text text-transparent">
              That Fits Your Business
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-6 text-lg md:text-xl font-semibold text-slate-700"
          >
            <span className="text-ox">Traditional Contact Centers</span> •{' '}
            <span className="text-ob">AI Automation</span> •{' '}
            <span className="text-purple-600">Hybrid Customer Support</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-base md:text-lg text-slate-500 max-w-xl leading-relaxed"
          >
            Whether you're looking to outsource your entire customer support operation, streamline workflows with intelligent AI-driven automation, or{' '}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-ox to-ob">build a tailored hybrid model that blends both</span>,
            {' '}Open Mind has the expertise, technology, and people to help you deliver seamless, exceptional customer experiences at every stage of the journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8 flex gap-4 flex-wrap"
          >
            <Link
              to="/services"
              className="px-7 py-3 bg-ox text-white text-sm font-semibold rounded-full shadow-lg shadow-ox/20 hover:shadow-xl hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden md:flex items-start justify-center pt-4"
          >
            <AiServicesFlipCards />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── SERVICE SECTIONS ─── */
function ServiceSection({ service, index }) {
  const isReversed = index % 2 === 1
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const mediaY = useTransform(scrollYProgress, [0, 1], [30, -30])
  const maskDirection = isReversed ? 'to right' : 'to left'
  const maskGradient = `linear-gradient(${maskDirection}, black 45%, transparent 95%)`

  return (
    <section ref={sectionRef} id={service.id} className="relative py-20 md:py-32 px-6 md:px-16 bg-white overflow-hidden">
      {/* Colorful glow accents, revealed through the faded side of the video */}
      <div
        className={`absolute -top-24 w-[420px] h-[420px] rounded-full blur-[110px] opacity-40 ${isReversed ? '-right-24' : '-left-24'}`}
        style={{ background: `radial-gradient(circle, ${service.color}, transparent 70%)` }}
      />
      <div
        className={`absolute bottom-0 w-[380px] h-[380px] rounded-full blur-[120px] opacity-30 ${isReversed ? '-left-16' : '-right-16'}`}
        style={{ background: `radial-gradient(circle, ${service.accent}, transparent 70%)` }}
      />

      {/* Media merged across the full section, faded toward the text side */}
      {service.video ? (
        <>
          {/* Mobile: contained, above the text */}
          <video
            src={service.video}
            autoPlay
            loop
            muted
            playsInline
            className="md:hidden relative w-full aspect-video rounded-2xl object-cover mb-10 shadow-lg"
          />
          {/* Desktop: covers the whole section, fading out on the text side */}
          <motion.video
            src={service.video}
            autoPlay
            loop
            muted
            playsInline
            style={{
              y: mediaY,
              WebkitMaskImage: maskGradient,
              maskImage: maskGradient,
            }}
            className={`hidden md:block pointer-events-none absolute inset-y-0 w-1/2 h-full object-cover ${
              isReversed ? 'left-0' : 'right-0'
            }`}
          />
        </>
      ) : service.image ? (
        <>
          {/* Mobile: contained card, above the text */}
          <img
            src={service.image}
            alt=""
            aria-hidden="true"
            className="md:hidden relative w-full aspect-video rounded-2xl object-cover mb-10 shadow-lg"
          />
          {/* Desktop: covers the whole section, fading out on the text side */}
          <motion.img
            src={service.image}
            alt=""
            aria-hidden="true"
            style={{
              y: mediaY,
              WebkitMaskImage: maskGradient,
              maskImage: maskGradient,
            }}
            className={`hidden md:block pointer-events-none absolute inset-y-0 w-1/2 h-full object-cover ${
              isReversed ? 'left-0' : 'right-0'
            }`}
          />
        </>
      ) : (
        <div
          className={`hidden md:flex absolute top-1/2 -translate-y-1/2 w-[36vw] max-w-lg aspect-square items-center justify-center rounded-full opacity-[0.08] ${
            isReversed ? 'left-0' : 'right-0'
          }`}
          style={{ background: service.color }}
        >
          <svg width="45%" height="45%" viewBox="0 0 24 24" fill="none" stroke={service.color} strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className={`flex ${isReversed ? 'md:justify-end' : 'md:justify-start'}`}>
          <FadeInSection>
            <div className="space-y-5 max-w-lg">
              <span className="text-7xl md:text-8xl font-light select-none pointer-events-none leading-none block" style={{ color: `${service.color}15` }}>
                {service.num}
              </span>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase block" style={{ color: service.color }}>
                {service.label}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight text-slate-900 whitespace-pre-line">
                {service.title}
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-slate-500">
                {service.desc}
              </p>
              <div className="flex items-center gap-3 pt-2">
                <span className="w-8 h-px" style={{ backgroundColor: service.color }} />
                <span className="text-sm font-medium" style={{ color: service.color }}>
                  {service.stat}
                </span>
              </div>
              <Link
                to={`/services/${service.path}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Learn more
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')
}

/* ─── TESTIMONIAL ─── */
function TestimonialCard({ t, open, onToggle }) {
  const [needsBtn, setNeedsBtn] = useState(false)
  const [vid, setVid] = useState(0)
  const bodyRef = useRef(null)

  useEffect(() => {
    setNeedsBtn(false)
    const el = bodyRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      if (el.scrollHeight > el.clientHeight + 8) {
        setNeedsBtn(true)
        ro.disconnect()
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [t])

  return (
    <motion.div
      key={t.name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="grid md:grid-cols-[320px_1fr] w-full rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/50 overflow-hidden"
    >
      {/* Photo — left */}
      <div className="flex flex-col items-center justify-center gap-4 p-8 md:p-10 md:border-r border-slate-100 bg-slate-50/50">
        <div className="relative w-44 h-52 md:w-52 md:h-60 rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-lg shadow-slate-300/40 shrink-0">
          {t.image ? (
            <img
              src={t.image}
              alt={t.name}
              className={`absolute inset-0 w-full h-full ${t.videos ? 'object-contain p-6' : 'object-cover object-top saturate-105 contrast-105'}`}
              loading={t === TESTIMONIALS[0] ? 'eager' : 'lazy'}
            />
          ) : t.captionQuote ? (
            <div className="absolute inset-0 w-full h-full flex flex-col justify-center p-5 bg-gradient-to-br from-ox/5 via-white to-ob/5">
              <span className="text-3xl leading-none text-ox/60 select-none" aria-hidden>&ldquo;</span>
              <p className="mt-1.5 text-[13px] leading-snug text-slate-700 font-medium">{t.captionQuote}</p>
            </div>
          ) : (
            <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gradient-to-br from-ox/10 via-purple-100 to-ob/10">
              <span className="text-5xl font-bold text-ox/70">{initials(t.name)}</span>
            </div>
          )}
        </div>
        <div className="text-center">
          <p className="font-bold text-lg leading-tight text-slate-900">{t.name}</p>
          <p className="text-slate-500 text-sm mt-1 leading-snug max-w-[240px]">{t.role}</p>
        </div>
      </div>

      {/* Quote / Video — right */}
      <div className="relative p-6 md:p-8 lg:p-10 flex flex-col justify-center">
        {t.videos ? (
          <div className="flex flex-col gap-5">
            <video
              key={vid}
              src={t.videos[vid]}
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-video rounded-2xl bg-slate-900 shadow-lg shadow-slate-300/50"
            />
            <div className="flex items-center gap-3">
              <button
                onClick={() => setVid(0)}
                className={`h-10 px-5 rounded-full text-[13px] font-semibold transition ${vid === 0
                  ? 'bg-ox text-white shadow-md shadow-ox/30'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-ox hover:text-ox'}`}
              >
                Video 1
              </button>
              <button
                onClick={() => setVid(1)}
                className={`h-10 px-5 rounded-full text-[13px] font-semibold transition ${vid === 1
                  ? 'bg-ox text-white shadow-md shadow-ox/30'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-ox hover:text-ox'}`}
              >
                Video 2
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="text-6xl leading-none text-ox/90 select-none" aria-hidden>&ldquo;</div>
            <div ref={bodyRef} className={`relative text-[15px] md:text-[16px] leading-[1.75] text-slate-600 transition-[max-height,column-count] duration-700 ease-out ${open ? 'md:columns-2 md:gap-12 md:text-[17px]' : 'overflow-hidden max-h-[220px]'}`}>
              {t.quote.split('\n').filter(Boolean).map((p, i) => (
                <p key={i} className={i > 0 ? 'mt-3 break-inside-avoid' : 'break-inside-avoid'}>{p}</p>
              ))}
              {!open && needsBtn && (
                <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              )}
            </div>
            {needsBtn && (
              <button
                onClick={onToggle}
                className="mt-4 self-start inline-flex items-center gap-1.5 text-sm font-semibold text-ox hover:text-orange-600 transition-colors"
              >
                {open ? 'View Less' : 'View More'}
                <span className={`text-xs transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
              </button>
            )}
          </>
        )}
      </div>
    </motion.div>
  )
}

/* ─── TESTIMONIAL: Netflix-style coverflow ─── */
function signedDiff(i, active, len) {
  let d = i - active
  if (d > len / 2) d -= len
  if (d < -len / 2) d += len
  return d
}

function SideMiniCard({ t }) {
  return (
    <div className="w-full rounded-2xl md:rounded-3xl border border-slate-100 bg-white p-3.5 md:p-5 shadow-xl shadow-slate-200/60">
      <div className="flex items-center gap-2.5 md:gap-3">
        <div className="w-9 h-9 md:w-11 md:h-11 rounded-full ring-2 ring-white shadow-md overflow-hidden shrink-0 ring-offset-1">
          <img
            src={t.image}
            alt={t.name}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-[12px] md:text-[13px] leading-tight text-slate-900 truncate">{t.name}</p>
          <p className="hidden md:block text-[11px] text-slate-400 truncate leading-snug">{t.role}</p>
        </div>
      </div>
      {t.quote && (
        <div className="mt-2.5 md:mt-3 text-[11px] md:text-[12.5px] text-slate-500 leading-relaxed line-clamp-3">
          &ldquo;{t.quote}&rdquo;
        </div>
      )}
    </div>
  )
}

function CoverCard({ t, diff, isMobile, hovered, open, innerRef, onHover, onLeave, onClick, onToggle }) {
  const sideX = isMobile ? 150 : 500
  const sideW = isMobile ? 120 : 240
  const isSide = diff !== 0
  const dir = diff === -1 ? -1 : 1

  const pos = !isSide
    ? { x: 0, y: '-54%', scale: 1, opacity: 1, rotateY: 0, zIndex: 30 }
    : hovered
      ? { x: dir * sideX * 0.8, y: '-50%', scale: 0.96, opacity: 1, rotateY: dir * 5, zIndex: 40 }
      : { x: dir * sideX, y: '-50%', scale: 0.85, opacity: 0.65, rotateY: dir * 14, zIndex: 10 }

  const w = !isSide ? (isMobile ? '100%' : open ? 1160 : 720) : sideW
  const ml = !isSide ? (isMobile ? '-50%' : open ? -580 : -360) : -sideW / 2

  return (
    <motion.div
      initial={false}
      animate={{ x: pos.x, y: pos.y, rotateY: pos.rotateY, scale: pos.scale, opacity: pos.opacity, zIndex: pos.zIndex }}
      transition={{ type: 'spring', stiffness: 130, damping: 22, mass: 1 }}
      onHoverStart={isSide ? onHover : undefined}
      onHoverEnd={isSide ? onLeave : undefined}
      onClick={isSide ? onClick : undefined}
      className={`absolute left-1/2 top-1/2 transition-[width,margin-left] duration-700 ease-out ${isSide ? 'cursor-pointer' : 'cursor-default'}`}
      style={{ width: w, marginLeft: ml, transformStyle: 'preserve-3d' }}
    >
      {isSide ? (
        <SideMiniCard t={t} />
      ) : (
        <div ref={innerRef} className="relative">
          <div
            className="absolute -inset-5 md:-inset-10 -z-10 rounded-[3rem] bg-gradient-to-br from-ox/20 via-purple-500/10 to-ob/20 blur-2xl"
            aria-hidden
          />
          <TestimonialCard t={t} open={open} onToggle={onToggle} />
        </div>
      )}
    </motion.div>
  )
}

function TestimonialSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hi, setHi] = useState(null)
  const [isMobile, setIsMobile] = useState(false)
  const [cardH, setCardH] = useState(520)
  const [open, setOpen] = useState(false)
  const centerRef = useRef(null)

  useEffect(() => {
    setOpen(false)
  }, [active])

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    const el = centerRef.current
    if (!el) return
    const setH = () => setCardH(el.offsetHeight + 8)
    setH()
    const ro = new ResizeObserver(setH)
    ro.observe(el)
    return () => ro.disconnect()
  }, [active])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((a) => (a + 1) % TESTIMONIALS.length), 8000)
    return () => clearInterval(id)
  }, [paused])

  const go = (i) => setActive((i + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section id="testimonials" className="py-20 md:py-28 px-6 md:px-16 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto">
        <FadeInSection>
          <div className="text-center">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-ox">Testimonial</span>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
              What Our Clients Say
            </h2>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <div
            className="relative mt-12 w-full"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative w-full" style={{ height: cardH, minHeight: isMobile ? 420 : 480, perspective: '1800px' }}>
              {TESTIMONIALS.map((t, i) => {
                const diff = signedDiff(i, active, TESTIMONIALS.length)
                if (Math.abs(diff) > 1) return null
                const side = diff === 0 ? null : diff === -1 ? 'left' : 'right'
                return (
                  <CoverCard
                    key={t.name}
                    t={t}
                    diff={diff}
                    isMobile={isMobile}
                    hovered={side !== null && hi === side}
                    innerRef={centerRef}
                    open={open}
                    onHover={() => side && setHi(side)}
                    onLeave={() => setHi(null)}
                    onClick={() => diff !== 0 && go(active + diff)}
                    onToggle={() => setOpen(!open)}
                  />
                )
              })}
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-center gap-6">
              <button
                onClick={() => go(active - 1)}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-slate-200 bg-white text-slate-600 flex items-center justify-center shadow-sm hover:bg-slate-50 hover:text-slate-900 transition"
              >
                ‹
              </button>
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    onClick={() => go(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-7 bg-ox' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(active + 1)}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-slate-200 bg-white text-slate-600 flex items-center justify-center shadow-sm hover:bg-slate-50 hover:text-slate-900 transition"
              >
                ›
              </button>
            </div>
          </div>
        </FadeInSection>
      </div>

      {/* Client logos marquee — full width */}
      <FadeInSection delay={0.2}>
        <p className="mt-16 text-sm font-semibold tracking-[0.2em] uppercase text-slate-400 text-center">Trusted by leading brands</p>
        <div className="mt-10 -mx-6 md:-mx-16 overflow-hidden w-screen" aria-label="Client logos">
          <div className="logo-track">
            {(() => {
              const clientLogos = [
                apolloLogo, cloudNineLogo, fortisLogo, resmedLogo, vishalLogo,
                bhartiLogo, rainbowLogo, vytalsLogo, walmartLogo, nimritLogo,
              ]
              const doubled = clientLogos.concat(clientLogos)
              return doubled.map((src, i) => (
                <img
                  key={`logo-${i}`}
                  src={src}
                  alt="Client logo"
                  className={`logo-item shrink-0 ${src === nimritLogo ? 'h-12 md:h-16' : 'h-18 md:h-24'}`}
                />
              ))
            })()}
          </div>
        </div>
      </FadeInSection>
    </section>
  )
}

/* ─── CTA ─── */
function CTASection() {
  return (
    <section id="contact" className="py-20 md:py-28 px-6 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <FadeInSection delay={0.1}>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
              Ready to Transform Your Customer Experience?
            </h2>
            <p className="mt-6 text-base md:text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
              Schedule a live demo with our team and see how Open Mind can help you scale support without compromising quality.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.2}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+919811331600"
                className="px-8 py-3.5 bg-ox text-white text-sm font-semibold rounded-full shadow-lg shadow-ox/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Call +91 9811331600
              </a>
              <a
                href="mailto:connect@openmind.in"
                className="px-8 py-3.5 border border-slate-200 text-slate-500 text-sm font-medium rounded-full hover:border-slate-300 hover:text-slate-700 transition-all duration-300"
              >
                Email connect@openmind.in
              </a>
            </div>
          </FadeInSection>
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-10 items-start">
          <FadeInSection delay={0.2}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-300 text-center lg:text-left">Or send us a message</p>
            <ContactForm />
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <div className="p-6 rounded-2xl bg-slate-50/60 border border-slate-100">
              <p className="font-semibold text-slate-800">Open Mind Services Limited</p>
              <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                B3-943, 9th Floor, Spaze IT-Tech Park,<br />Sohna Road, Gurgaon
              </p>
              <a href="tel:+919811331600" className="mt-3 block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                +91 9811331600
              </a>
              <a
                href="https://www.google.com/maps?q=28.412598,77.0438633"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ox hover:underline"
              >
                Open in Maps →
              </a>
            </div>
            <div className="mt-6 rounded-3xl overflow-hidden border border-slate-100 shadow-lg shadow-slate-200/50">
              <iframe
                title="Open Mind Services Limited — location"
                src="https://www.google.com/maps?q=28.412598,77.0438633(Open+Mind+Services+Limited)&z=16&output=embed"
                className="w-full h-[320px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}

/* ─── FOOTER ─── */
const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/openmindserviceslimited',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/open-mind-services-limited',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/open_mind_hybrid',
    path: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.9.423.423.682.82.9 1.382.166.422.36 1.057.415 2.227.055 1.265.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.423-.824.682-1.38.9-.42.166-1.065.36-2.235.415-1.274.055-1.65.07-4.854.07-3.205 0-3.585-.015-4.851-.07-1.178-.061-1.814-.256-2.238-.421-.568-.224-.963-.479-1.386-.899-.423-.419-.679-.824-.898-1.38-.162-.42-.357-1.065-.412-2.235-.061-1.274-.076-1.65-.076-4.854 0-3.205.015-3.585.076-4.851.055-1.178.25-1.814.412-2.238.219-.568.475-.963.898-1.386.423-.423.818-.679 1.386-.898.424-.162 1.065-.357 2.238-.412 1.266-.061 1.646-.076 4.851-.076zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
]

function FooterSection() {
  return (
    <footer className="border-t border-slate-100 py-16 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="OpenMind Logo" className="h-7 w-auto" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              AI-powered customer support outsourcing. We help enterprises deliver world-class experiences at scale.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-5">Services</h4>
            <div className="space-y-3">
              {services.map((s) => (
                <Link key={s.path} to={`/services/${s.path}`} className="block text-sm text-slate-400 hover:text-slate-700 transition-colors">{s.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-5">Company</h4>
            <div className="space-y-3">
              <Link to="/about" className="block text-sm text-slate-400 hover:text-slate-700 transition-colors">About Us</Link>
              <Link to="/case-studies" className="block text-sm text-slate-400 hover:text-slate-700 transition-colors">Case Studies</Link>
              <Link to="/careers" className="block text-sm text-slate-400 hover:text-slate-700 transition-colors">Careers</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-5">Contact</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <a href="tel:+919811331600" className="block hover:text-slate-700 transition-colors">+91 9811331600</a>
              <a href="mailto:connect@openmind.in" className="block hover:text-slate-700 transition-colors">connect@openmind.in</a>
              <p className="leading-relaxed">
                B3-943, 9th Floor, Spaze IT-Tech Park<br />
                Sohna Road, Gurgaon
              </p>
              <div className="flex items-center gap-2.5 pt-2">
                {SOCIAL_LINKS.map(({ name, href, path }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-ox hover:bg-ox hover:text-white hover:shadow-lg hover:shadow-ox/20"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-300">
          <p>&copy; 2026 Open Mind Services Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-500 transition-colors">Privacy Policy</Link>
            <Link to="/terms-conditions" className="hover:text-slate-500 transition-colors">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── HOME PAGE ─── */
function HomePage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Open Mind Services Limited',
    url: 'https://www.openmind.in',
    logo: 'https://www.openmind.in/logo.png',
    description: 'AI-powered customer experience outsourcing: omnichannel support, generative AI IVR, AI chatbots, intelligent automation, and analytics and reporting for enterprise clients.',
    email: 'connect@openmind.in',
    telephone: '+91-9811331600',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'B3-943, 9th Floor, Spaze IT-Tech Park',
      addressLocality: 'Gurugram',
      addressRegion: 'Haryana',
      postalCode: '122002',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.linkedin.com/company/open-mind-services-limited',
      'https://www.facebook.com/openmindserviceslimited',
    ],
  }

  return (
    <>
      <SeoHead
        title="AI-Powered Customer Experience Solutions"
        description="Open Mind Services Limited provides AI-powered customer experience outsourcing: omnichannel support, generative AI IVR, AI chatbots, intelligent automation, and analytics for enterprise clients in India."
        canonical="https://www.openmind.in/"
      />
      <JsonLd data={organizationSchema} />
      <HeroSection />
      {services.map((service, i) => (
        <ServiceSection key={service.id} service={service} index={i} />
      ))}
      <TestimonialSection />
      <TrustStats />
      <CTASection />
    </>
  )
}

/* ─── LAYOUT ─── */
function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-ox/20">
      <Navbar />
      {children}
      <FooterSection />
      <ChatVoiceWidget />
    </div>
  )
}

/* ─── APP ─── */
function ScrollHandler() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    const id = hash.replace('#', '')
    if (id) {
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [hash, pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollHandler />
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/case-studies" element={<Layout><CaseStudiesPage /></Layout>} />
        <Route path="/careers" element={<Layout><CareersPage /></Layout>} />
        <Route path="/services" element={<Layout><ExploreServicesPage /></Layout>} />
        <Route path="/services/revenue-impact" element={<Layout><AnalyticsServicePage /></Layout>} />
        <Route path="/services/omnichannel-support" element={<Layout><OmnichannelServicePage /></Layout>} />
        <Route path="/services/generative-ai-ivr" element={<Layout><GenerativeAiIvrPage /></Layout>} />
        <Route path="/services/ai-chatbots" element={<Layout><ChatbotServicePage /></Layout>} />
        <Route path="/services/custom-crms" element={<Layout><CustomCrmServicePage /></Layout>} />
        <Route path="/services/:slug" element={<Layout><ServiceDetailPage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/privacy-policy" element={<Layout><PrivacyPolicyPage /></Layout>} />
        <Route path="/terms-conditions" element={<Layout><TermsPage /></Layout>} />
        <Route path="/faq" element={<Layout><FAQPage /></Layout>} />
        <Route path="*" element={<Layout><PlaceholderPage eyebrow="404" title="Page Not Found" /></Layout>} />
      </Routes>
    </>
  )
}
