import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import about from '../data/about'


const traits = [
  { label: 'Degree',   value: 'BS Information Technology' },
  { label: 'Focus',    value: 'Front-End & UI/UX'         },
  { label: 'Stack',    value: 'React · Vite · Tailwind'   },
  { label: 'Based',    value: 'Davao City, PH'         },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-5 md:px-12 max-w-7xl mx-auto">
      <SectionLabel>About</SectionLabel>

      <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-light text-ink leading-snug">
            Turning ideas into{' '}
            <span className="italic gradient-text">practical</span>{' '}
            digital solutions.
          </h2>
          <p className="mt-6 font-sans text-sm text-muted leading-relaxed whitespace-pre-line">
            {about.aboutBio}
          </p>
          <div className="mt-8 flex items-center gap-3">
            <div className="h-px w-8 bg-rose" />
            <span className="font-sans text-xs text-rose">Open to opportunities</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="grid grid-cols-2 gap-3"
        >
          {traits.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.18 + i * 0.07 }}
              className="bg-surface border border-border p-5 hover:border-rose card-hover"
            >
              <p className="label mb-2">{t.label}</p>
              <p className="font-sans text-sm text-ink leading-snug">{t.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
