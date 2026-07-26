import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Layers } from 'lucide-react'
import { projects } from '../data/content'
import { SectionHeading } from './Reveal'

function ProjectCard({ project, index }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="[perspective:1600px] h-[420px]"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden] glass-strong rounded-3xl p-7 flex flex-col">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-accent-blue/30 to-accent-cyan/30 flex items-center justify-center mb-5">
            <Layers size={20} className="text-accent-cyan" />
          </div>
          <span className="text-xs font-semibold text-accent-purple uppercase tracking-wide">
            {project.subtitle}
          </span>
          <h3 className="font-display text-xl font-semibold text-white mt-2 mb-3">{project.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed flex-1">{project.description}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                {t}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 text-slate-500">
                +{project.tech.length - 4}
              </span>
            )}
          </div>
          <span className="text-xs text-slate-500 mt-4">Hover to see details →</span>
        </div>

        {/* Back */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] glass-strong rounded-3xl p-7 flex flex-col bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-purple/10">
          <h4 className="font-display text-base font-semibold text-white mb-4">Key Details</h4>
          <ul className="space-y-2 flex-1 overflow-y-auto pr-1">
            {project.details.map((d) => (
              <li key={d} className="text-xs text-slate-300 flex gap-2 leading-relaxed">
                <span className="text-accent-cyan mt-1 shrink-0">▹</span>
                {d}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mt-4 mb-3">
            {project.tech.map((t) => (
              <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                {t}
              </span>
            ))}
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-cyan hover:text-white transition-colors"
            >
              View project <ExternalLink size={12} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          desc="Hover any card to flip it and see the technical details behind the result."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
