import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative py-10 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind &amp; Framer Motion.</span>
        <a href="#top" className="hover:text-white transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
