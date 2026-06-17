import about from '../data/about'
import contact from '../data/contact'

export default function Footer() {
  return (
    <footer className="border-t border-border px-5 md:px-12 py-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <span className="font-serif text-lg text-muted">{about.name}</span>
        <span className="label">{new Date().getFullYear()} · Built with React + Vite + Tailwind</span>
        <a
          href={`mailto:${contact.email}`}
          className="label hover:text-rose transition-colors"
        >
          {contact.email}
        </a>
      </div>
    </footer>
  )
}
