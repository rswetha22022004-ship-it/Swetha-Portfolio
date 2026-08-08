import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import emailjs from '@emailjs/browser'
import profileImg from '../assets/profile.jpg'
import SectionHeading from './SectionHeading'
import Toast from './Toast'
import { profile } from '../data/portfolioData'

// EmailJS configuration — fill these in via the .env file at the project root.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

emailjs.init(PUBLIC_KEY)

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [toast, setToast] = useState(null) // { type: 'success' | 'error', message }
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 4200)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    try {
      // Deliver the message to Swetha's inbox. The template's "To Email" field should
      // be set to {{to_email}} so the message is routed to the address below.
      const payload = { ...form, to_email: profile.email }
      const res = await emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, PUBLIC_KEY)
      if (res.status !== 200) throw new Error('Send failed')
      setForm({ name: '', email: '', message: '' })
      showToast('success', "Message sent successfully! I'll get back to you soon.")
    } catch (err) {
      console.error('EmailJS error:', err)
      showToast('error', "Couldn't send your message. Please try again or email me directly.")
    } finally {
      setSending(false)
    }
  }

  const info = [
    { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: FiMapPin, label: 'Location', value: profile.location, href: null },
  ]

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="GET IN TOUCH" title="Let's build something great" subtitle="Open to Software Developer, Python Developer, Frontend and Full Stack roles." />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass-strong flex flex-col items-center rounded-3xl p-8 text-center lg:col-span-2"
          >
            <div className="relative mb-5">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-primary/50 to-accent/40 blur-xl" />
              <img src={profileImg} alt="Swetha R" className="relative h-28 w-28 rounded-full object-cover object-top ring-4 ring-primary/50" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">{profile.name}</h3>
            <p className="mt-1 text-sm text-white/50">{profile.headline}</p>

            <div className="mt-6 w-full space-y-3">
              {info.map((item) => (
                <a
                  key={item.label}
                  href={item.href || undefined}
                  className={`cursor-hover flex items-center gap-3 rounded-xl glass px-4 py-3 text-left ${item.href ? 'hover:shadow-glow' : ''}`}
                >
                  <item.icon className="text-accent" size={16} />
                  <span className="text-sm text-white/70">{item.value}</span>
                </a>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer" className="cursor-hover grid h-10 w-10 place-items-center rounded-full glass text-white/70 hover:text-white hover:shadow-glow">
                <FiGithub size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cursor-hover grid h-10 w-10 place-items-center rounded-full glass text-white/70 hover:text-white hover:shadow-glow">
                <FiLinkedin size={17} />
              </a>
              <a href={`mailto:${profile.email}`} className="cursor-hover grid h-10 w-10 place-items-center rounded-full glass text-white/70 hover:text-white hover:shadow-glow">
                <FiMail size={17} />
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/50">Name</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-primary/60"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/50">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-primary/60"
                />
              </div>
            </div>
            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-medium text-white/50">Message</label>
              <textarea
                required
                rows={5}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the opportunity or project..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-primary/60"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="cursor-hover btn-primary mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white disabled:opacity-60 sm:w-auto sm:px-8"
            >
              {sending ? 'Sending...' : <>Send Message <FiSend /></>}
            </button>
          </motion.form>
        </div>
      </div>

      <Toast show={!!toast} message={toast?.message} type={toast?.type} />
    </section>
  )
}
