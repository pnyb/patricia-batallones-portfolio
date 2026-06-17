import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import projects from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 px-5 md:px-12 max-w-7xl mx-auto">
      <SectionLabel>Projects</SectionLabel>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="group bg-surface border border-border card-hover overflow-hidden flex flex-col"
          >
            {/* Screenshot */}
            <div className="relative w-full aspect-video overflow-hidden bg-bg">
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-blush via-surface to-sand">
                  <div className="w-10 h-10 border border-border flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A89B8C" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <path d="M3 9h18M9 21V9"/>
                    </svg>
                  </div>
                  <p className="label">Add screenshot</p>
                </div>
              )}
              <div className="absolute top-3 left-3">
                <span className="font-sans text-xs bg-bg/80 backdrop-blur-sm border border-border px-2 py-1 text-muted">
                  {p.type}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-5 md:p-6 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-serif text-2xl text-ink font-medium group-hover:text-rose transition-colors duration-300">
                  {p.title}
                </h3>
                <div className="flex gap-4 shrink-0 pt-1">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label hover:text-rose transition-colors"
                    >
                      Live ↗
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="label hover:text-mauve transition-colors"
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              </div>

              <p className="font-sans text-sm text-muted leading-relaxed flex-1">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {p.stack.map(s => (
                  <span
                    key={s}
                    className="font-sans text-xs border border-border px-2.5 py-1 text-muted group-hover:border-rose-l transition-colors duration-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
