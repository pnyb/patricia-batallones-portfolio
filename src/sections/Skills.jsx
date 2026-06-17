import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import skills from '../data/skills'

const categoryAccents = {
  'Frontend':          { border: 'hover:border-rose',  dot: 'bg-rose',  label: 'text-rose'  },
  'Backend':           { border: 'hover:border-mauve', dot: 'bg-mauve', label: 'text-mauve' },
  'Technical Skills':  { border: 'hover:border-mauve', dot: 'bg-mauve', label: 'text-mauve' },
  'Tools & Platforms': { border: 'hover:border-dim',   dot: 'bg-dim',   label: 'text-dim'   },
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 px-5 md:px-12 max-w-7xl mx-auto">
      <SectionLabel>Skills</SectionLabel>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {skills.map((group, i) => {
          const accent = categoryAccents[group.category] || { border: 'hover:border-border', dot: 'bg-dim', label: 'text-dim' }
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-surface border border-border p-6 md:p-8 card-hover ${accent.border}`}
            >
              <div className="flex items-center gap-2 mb-6">
                <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                <p className={`label ${accent.label}`}>{group.category}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map(skill => (
                  <span
                    key={skill}
                    className="font-sans text-sm text-ink border border-border px-3 py-1.5 bg-bg hover:border-rose hover:text-rose transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Learning strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-5 border border-dashed border-rose-l bg-blush/40 p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4"
      >
        <p className="label shrink-0 text-rose">Currently learning</p>
        <div className="w-px h-4 bg-border hidden md:block" />
        <div className="flex flex-wrap gap-2">
          {['TypeScript', 'Next.js', 'WordPress Custom Themes', 'AI Automation'].map(s => (
            <span key={s} className="font-sans text-sm text-muted border border-dashed border-rose-l px-3 py-1.5">
              {s}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
