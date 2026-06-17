import { motion } from 'framer-motion'
import SectionLabel from '../components/SectionLabel'
import experience from '../data/experience'
import education from '../data/education'

function TimelineItem({ item, index, isEdu }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group grid md:grid-cols-[180px_1fr] gap-3 md:gap-12 py-7 border-b border-border"
    >
      <div className="pt-1">
        <p className="label">{item.period}</p>
        {item.type && (
          <span className="inline-block mt-2 font-sans text-xs text-rose">{item.type}</span>
        )}
      </div>

      {/* Left border + bullet */}
      <div className="relative md:pl-8 md:border-l border-border group-hover:border-rose transition-colors duration-300">

        {/* Timeline bullet — only visible on md+ */}
        <div className="hidden md:block absolute -left-[5px] top-[10px] w-2.5 h-2.5 rounded-full border-2 border-border bg-bg group-hover:border-rose group-hover:bg-rose transition-all duration-300" />

        <h3 className="font-serif text-xl md:text-2xl text-ink font-medium">
          {isEdu ? item.degree : item.role}
        </h3>
        <p className="font-sans text-sm text-muted mt-1 mb-4">
          {isEdu ? item.school : item.company}
        </p>
        {item.bullets && (
          <ul className="space-y-2">
            {item.bullets.map((b, i) => (
              <li key={i} className="font-sans text-sm text-muted flex gap-2 items-start">
                <span className="text-rose shrink-0 mt-0.5">›</span>
                {b}
              </li>
            ))}
          </ul>
        )}
        {item.notes && (
          <p className="font-sans text-sm text-muted">{item.notes}</p>
        )}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="journey" className="py-20 md:py-28 px-5 md:px-12 max-w-7xl mx-auto">
      <SectionLabel>Journey</SectionLabel>

      {/* Education subcategory */}
      <div className="mb-2">
        <p className="label text-rose mb-1">Education</p>
      </div>
      {education.map((item, i) => (
        <TimelineItem key={item.id} item={item} index={i} isEdu={true} />
      ))}

      {/* Experience subcategory */}
      <div className="mt-10 mb-2">
        <p className="label text-mauve mb-1">Experience</p>
      </div>
      {experience.map((item, i) => (
        <TimelineItem key={item.id} item={item} index={education.length + i} isEdu={false} />
      ))}

    </section>
  )
}