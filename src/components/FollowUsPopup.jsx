import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/social'

/**
 * Post-submit "follow us" popup.
 * Shown once a visitor successfully sends the contact form, inviting them to
 * follow Open Mind on social for latest news and updates.
 */
export default function FollowUsPopup({ open, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="follow-us-title"
            className="relative w-full max-w-md rounded-3xl bg-white p-7 sm:p-8 text-center shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-ox/10 text-ox">
              <Sparkles className="h-7 w-7" />
            </span>

            <h2 id="follow-us-title" className="text-xl font-bold text-slate-900">
              Thanks — message sent!
            </h2>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              Follow us on Instagram, Facebook and LinkedIn for the latest news and updates.
            </p>

            <div className="mt-6 space-y-2.5">
              {SOCIAL_LINKS.map(({ name, href, color, path }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-left transition-all duration-300 hover:border-slate-200 hover:bg-white hover:shadow-md"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ backgroundColor: color }}
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                      <path d={path} />
                    </svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-slate-800 group-hover:text-slate-900">
                      {name}
                    </span>
                    <span className="block text-xs text-slate-400">Latest news &amp; updates</span>
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="ml-auto h-4 w-4 shrink-0 text-slate-300 group-hover:text-slate-500 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-full bg-ox px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-ox/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Continue browsing
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
