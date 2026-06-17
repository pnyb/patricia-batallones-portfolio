import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import contact from '../data/contact'
import emailjs from '@emailjs/browser'

const SHOW_FORM = true
const SERVICE_ID  = 'service_znte22s'
const TEMPLATE_ID = 'template_xpmp4wn'
const PUBLIC_KEY  = 'xS6AlY-cKm7idB6dC'

export default function Contact() {
  const [sent,    setSent]    = useState(false)
  const [sending, setSending] = useState(false)
  const formRef = useRef()

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Honeypot check
    const honeypot = formRef.current.querySelector('[name="honeypot"]')
    if (honeypot && honeypot.value) return

    setSending(true)
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setSent(true)
    } catch (err) {
      console.error(err)
      alert('Something went wrong. Please try again or email me directly.')
    } finally {
      setSending(false)
    }
  }

  const socials = [
    { label: 'Email',    value: contact.email,         href: `mailto:${contact.email}` },
    { label: 'GitHub',   value: 'github.com/pnyb',     href: contact.github   },
    { label: 'Facebook', value: contact.facebook,      href: contact.facebook },
    { label: 'LinkedIn', value: contact.linkedin,      href: contact.linkedin },
  ].filter(s => s.value)

  return (
    <section id="contact" className="py-20 md:py-28 px-5 md:px-12 max-w-7xl mx-auto">
      <SectionLabel>Contact</SectionLabel>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 md:mb-16"
      >
        <div>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-ink leading-snug">
            Have a <span className="italic gradient-text">role</span>, a <span className="italic gradient-text">project</span>, 
            <br />or just want to <span className="italic gradient-text">connect</span>?
          </h2>
          <p className="mt-4 font-sans text-sm text-muted leading-relaxed">
            I'd be glad to hear from you.
          </p>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10 md:gap-20 items-start">
        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-1"
        >
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.label !== 'Email' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center justify-between py-4 border-b border-border hover:border-rose group transition-colors duration-300"
            >
              <span className="label group-hover:text-rose transition-colors">{s.label}</span>
              <span className="font-sans text-sm text-muted group-hover:text-ink transition-colors flex items-center gap-2">
                {s.value}
                <span className="text-rose opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
              </span>
            </a>
          ))}
        </motion.div>

        {/* Form */}
        {SHOW_FORM && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-surface border border-border p-6 md:p-8"
          >
            {sent ? (
              <div className="py-10 text-center">
                <p className="font-serif text-3xl text-rose">Message sent ✦</p>
                <p className="label mt-3">I'll get back to you soon.</p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="label block mb-2">Name</label>
                  <input
                    name="name"
                    required
                    className="w-full bg-transparent border-b border-border focus:border-rose outline-none font-sans text-sm text-ink py-2.5 transition-colors placeholder:text-dim"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="label block mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full bg-transparent border-b border-border focus:border-rose outline-none font-sans text-sm text-ink py-2.5 transition-colors placeholder:text-dim"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="label block mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-border focus:border-rose outline-none font-sans text-sm text-ink py-2.5 transition-colors resize-none placeholder:text-dim"
                    placeholder="What project or opportunity are you reaching out about?"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full font-sans text-sm bg-rose text-white py-3 hover:bg-rose-d transition-colors duration-300 disabled:opacity-40"
                >
                  {sending ? 'Sending…' : 'Send Message →'}
                </button>
              </form>
            )}
          </motion.div>
        )}
      </div>
    </section>
  )
}
