import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import about from '../data/about'

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 35, damping: 18 })
  const springY = useSpring(mouseY, { stiffness: 35, damping: 18 })
  const nameX = useTransform(springX, [-1,1], [-10, 10])
  const nameY = useTransform(springY, [-1,1], [-5, 5])

  useEffect(() => {
    const move = e => {
      mouseX.set((e.clientX / window.innerWidth  - 0.5) * 2)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-between px-5 md:px-12 pt-24 pb-10 max-w-7xl mx-auto overflow-hidden">

      {/* Soft background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full bg-rose-l opacity-40 blur-[80px]" />
        <div className="absolute bottom-0 -left-10 w-[320px] h-[320px] rounded-full bg-sand opacity-50 blur-[70px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full bg-blush opacity-30 blur-[60px]" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-2 md:gap-16 items-center gap-10 py-6 md:py-0">

        {/* Left — text */}
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="label mb-5"
          >
           IT Graduate · Frontend Developer · Web Development Enthusiast
          </motion.p>

          <motion.div style={{ x: nameX, y: nameY }}>
            <h1 className="font-serif font-light leading-none text-[3.2rem] sm:text-7xl md:text-8xl text-ink select-none">
              {about.name.split(' ').map((word, i) => (
                <span key={i} className="block">
                  {i === 1
                    ? <span className="gradient-text italic">{word}</span>
                    : word}
                </span>
              ))}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-7 font-sans text-sm text-muted leading-relaxed max-w-xs whitespace-pre-line"
          >
            {about.heroBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="font-sans text-sm bg-rose text-white px-6 py-3 hover:bg-rose-d transition-colors duration-300"
            >
              View Projects →
            </a>
            <a
              href={about.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm border border-border text-muted px-6 py-3 hover:border-rose hover:text-rose transition-colors duration-300"
            >
              Download CV ↗
            </a>
          </motion.div>
        </div>

        {/* Right — photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative w-full max-w-[300px] md:max-w-none mx-auto z-10"
        >
          <div className="relative aspect-[3/4] max-h-[420px] md:max-h-[520px] overflow-hidden bg-surface border border-border">
            <img src="/images/me.png" className="w-full h-full object-cover object-top" alt="Your Name" />

            {/* Decorative corner lines only — no stat boxes */}
            <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-rose opacity-50" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-mauve opacity-50" />
          </div>

          {/* Decorative dot grid behind photo */}
          <div
            className="absolute -bottom-4 -right-4 w-24 h-24 opacity-20 -z-10"
            style={{
              backgroundImage: 'radial-gradient(circle, #C9738A 1px, transparent 1px)',
              backgroundSize: '8px 8px',
            }}
          />
        </motion.div>
      </div>

      {/* Scroll hint 
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="flex items-center gap-3 relative z-10"
      >
        <span className="label">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 bg-border"
        />
      </motion.div>*/}
    </section>
  )
}
