'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, MessageCircle, AlertCircle, Loader2, Mail } from 'lucide-react'
import { profile } from '@/data/profile'

const topics = [
  'Full-Time / Lead Role',
  'SaaS Architecture',
  'REST APIs & JWT',
  'MySQL Optimization',
  'Consulting / Freelance',
]

export function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Full-Time / Lead Role',
    subject: '',
    message: '',
    botcheck: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'validation_error' | 'send_error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [lastSentAt, setLastSentAt] = useState<number>(0)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (status === 'validation_error' || status === 'send_error') {
      setStatus('idle')
    }
  }

  const buildMailtoUrl = () => {
    const finalSubject = form.subject
      ? `[${form.topic}] ${form.subject}`
      : `[${form.topic}] Inquiry from ${form.name}`
    const body = `Hi Virendra,\n\nName: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\n\nMessage:\n${form.message}\n\n---\nSent via portfolio contact form`
    return `mailto:${profile.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Ignore automated bot submissions that fill the hidden honeypot field
    if (form.botcheck) {
      return
    }

    // Prevent rapid duplicate submissions (15s cooldown)
    if (lastSentAt && Date.now() - lastSentAt < 15000) {
      setErrorMessage('Please wait a few seconds before sending another message.')
      setStatus('send_error')
      return
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('validation_error')
      return
    }

    const finalSubject = form.subject.trim()
      ? `[${form.topic}] ${form.subject.trim()}`
      : `[${form.topic}] Portfolio Inquiry from ${form.name.trim()}`

    setStatus('sending')
    setErrorMessage('')

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 6000)
    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY

    try {
      const response = web3FormsKey
        ? await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            signal: controller.signal,
            body: JSON.stringify({
              access_key: web3FormsKey,
              name: form.name.trim(),
              email: form.email.trim(),
              subject: finalSubject,
              topic: form.topic,
              message: form.message.trim(),
            }),
          })
        : await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            signal: controller.signal,
            body: JSON.stringify({
              name: form.name.trim(),
              email: form.email.trim(),
              _replyto: form.email.trim(),
              _subject: finalSubject,
              topic: form.topic,
              message: form.message.trim(),
              _template: 'table',
              _captcha: 'false',
            }),
          })

      const data = await response.json().catch(() => null)
      const isSuccess = data?.success === true || data?.success === 'true'

      if (!response.ok || !isSuccess) {
        throw new Error(
          typeof data?.message === 'string' && data.message.trim()
            ? data.message
            : 'Direct email delivery failed.'
        )
      }

      setStatus('sent')
      setLastSentAt(Date.now())
      setForm(prev => ({
        ...prev,
        name: '',
        email: '',
        subject: '',
        message: '',
        botcheck: '',
      }))
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorMessage('Email service timed out after 6s.')
      } else {
        setErrorMessage(
          err instanceof Error && err.message
            ? err.message
            : 'Direct email delivery failed.'
        )
      }
      setStatus('send_error')
    } finally {
      clearTimeout(timeoutId)
    }
  }

  const handleMailtoFallback = () => {
    window.location.href = buildMailtoUrl()
  }

  const handleWhatsAppDirect = () => {
    const text = `Hi Virendra, my name is ${form.name || 'there'}. I am reaching out regarding *${form.topic}*.\n\nMessage: ${form.message || 'I would like to discuss a project with you.'}`
    window.open(
      `https://wa.me/919074900032?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/60 p-6 shadow-glow backdrop-blur-md sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>
        <p className="mt-1 text-xs text-slate-400">
          Fill out the details below to send an email directly to my inbox or dispatch via WhatsApp.
        </p>
      </div>

      {/* Topic selection chips */}
      <div className="mb-6">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
          Discussion Topic
        </label>
        <div className="flex flex-wrap gap-2">
          {topics.map(t => (
            <button
              type="button"
              key={t}
              onClick={() => setForm({ ...form, topic: t })}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                form.topic === t
                  ? 'border border-cyan-400/40 bg-cyan-400/15 text-cyan-200'
                  : 'border border-white/10 bg-slate-950/60 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Hidden honeypot field for spam bot protection */}
      <input
        type="text"
        name="botcheck"
        value={form.botcheck}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-xs font-medium text-slate-300">
          <span>Your Name *</span>
          <input
            name="name"
            required
            maxLength={100}
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            placeholder="e.g. Rahul Sharma"
          />
        </label>

        <label className="block space-y-1.5 text-xs font-medium text-slate-300">
          <span>Your Email *</span>
          <input
            name="email"
            required
            type="email"
            maxLength={160}
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            placeholder="rahul@company.com"
          />
        </label>
      </div>

      <label className="mt-4 block space-y-1.5 text-xs font-medium text-slate-300">
        <span>Subject (Optional)</span>
        <input
          name="subject"
          maxLength={150}
          value={form.subject}
          onChange={handleChange}
          className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
          placeholder="e.g. Scalable Multi-tenant SaaS Architecture"
        />
      </label>

      <label className="mt-4 block space-y-1.5 text-xs font-medium text-slate-300">
        <span>Project or Role Scope *</span>
        <textarea
          name="message"
          required
          rows={5}
          maxLength={2000}
          value={form.message}
          onChange={handleChange}
          className="w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
          placeholder="Briefly describe your requirements, timeline, or position details..."
        />
      </label>

      {/* Submit Buttons */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-xs font-bold text-slate-950 shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending Email...
            </>
          ) : (
            <>
              <Send size={15} />
              Send Email
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppDirect}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/20"
        >
          <MessageCircle size={15} />
          Send via WhatsApp
        </button>
      </div>

      {status === 'sent' && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
          <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
          <span>
            Message sent directly to {profile.email}! I&apos;ll get back to you shortly.
          </span>
        </div>
      )}

      {status === 'validation_error' && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-xs text-rose-200">
          <AlertCircle size={16} className="shrink-0 text-rose-400" />
          <span>Please fill in your name, email, and message before submitting.</span>
        </div>
      )}

      {status === 'send_error' && (
        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0 text-amber-400" />
            <span>
              {errorMessage || 'Direct email delivery failed.'} You can also open your mail app.
            </span>
          </div>
          <button
            type="button"
            onClick={handleMailtoFallback}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 text-[11px] font-semibold text-amber-100 transition hover:bg-amber-400/25"
          >
            <Mail size={13} />
            Open Email App
          </button>
        </div>
      )}
    </motion.form>
  )
}
