import { useState } from 'react'
import { Link } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'
import { copyToClipboard } from '../utils/helpers'

const CONTACT_EMAIL = 'contact@number-counter.com'

export default function ContactPage() {
  const route = ROUTE_BY_ID.contact
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || ''

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'mailto' | 'error'
  const [errorMsg, setErrorMsg] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(CONTACT_EMAIL)
    if (ok) {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim()) return
    setErrorMsg('')

    // If a real form backend (e.g. Formspree / Web3Forms) is configured via env, submit directly
    if (endpoint) {
      setStatus('sending')
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
        })
        if (!res.ok) throw new Error('Submission failed')
        setStatus('sent')
        setName('')
        setEmail('')
        setMessage('')
      } catch {
        setStatus('error')
        setErrorMsg(`Could not send automatically. Please email ${CONTACT_EMAIL} directly.`)
      }
      return
    }

    // Fallback: open pre-filled email draft and show honest confirmation + copy email option
    const subject = encodeURIComponent(`Number-Counter.com Message from ${name.trim() || 'Visitor'}`)
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`)
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  return (
    <ToolPageLayout route={route}>
      <div className="max-w-2xl mt-4 space-y-6">
        <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">Send Us a Message</h2>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="h-8 px-3 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200 transition-colors"
            >
              {copiedEmail ? '✓ Email Copied' : `Copy ${CONTACT_EMAIL}`}
            </button>
          </div>

          <div className="text-sm text-slate-600 dark:text-zinc-400 space-y-2.5 mb-6 leading-relaxed">
            <p>
              We can help with bug reports, new tool ideas, language translations, and privacy requests. Email us directly at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
                {CONTACT_EMAIL}
              </a>{' '}
              or use the quick form below. We usually reply [e.g. within 3 business days].
            </p>
            {!endpoint && (
              <p>
                This form opens a pre-filled draft in your email app. Nothing is sent until you press send there.
              </p>
            )}
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Please do not send passwords or sensitive personal information. To see how we handle emails you send us, read our{' '}
              <Link to="/privacy" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          {status === 'sent' ? (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-sm font-medium space-y-2">
              <p>Thank you! Your message has been sent successfully.</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="text-xs font-semibold underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {status === 'mailto' && (
                <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-900 dark:text-blue-200 text-xs sm:text-sm">
                  We attempted to open your email app with a pre-filled draft. If no email app opened, copy{' '}
                  <strong>{CONTACT_EMAIL}</strong> using the button above and paste your message into Gmail or your mail provider.
                </div>
              )}

              {status === 'error' && errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs sm:text-sm">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300 mb-1.5" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300 mb-1.5" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-zinc-300 mb-1.5" htmlFor="contact-msg">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about a bug, tool idea, translation suggestion, or privacy request..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-sm shadow-sm transition-colors"
              >
                {status === 'sending'
                  ? 'Sending...'
                  : endpoint
                  ? 'Send Message'
                  : 'Open Email Draft'}
              </button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/privacy" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Terms of Use
            </Link>
            <Link to="/about" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              About
            </Link>
          </div>
        </div>
      </div>
    </ToolPageLayout>
  )
}
