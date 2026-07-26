import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/content'
import { SectionHeading } from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built and led"
          desc="Progressive experience across retail sales, SMB account management, and store leadership."
        />

        <div className="relative">
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue/60 via-accent-purple/60 to-accent-cyan/40 md:-translate-x-1/2" />

          <div className="space-y-14">
            {experience.map((exp, i) => (
              <div
                key={exp.role + exp.period}
                className={`relative md:flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start`}
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="absolute left-0 md:left-1/2 top-1 w-8 h-8 rounded-full glass-strong flex items-center justify-center md:-translate-x-1/2 z-10"
                >
                  <Briefcase size={14} className="text-accent-cyan" />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  className={`ml-14 md:ml-0 md:w-[46%] glass rounded-2xl p-6 hover:border-accent-purple/30 border border-transparent transition-colors ${
                    i % 2 === 0 ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'
                  }`}
                >
                  <span className="text-xs font-semibold text-accent-cyan uppercase tracking-wide">
                    {exp.period}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white mt-1">{exp.role}</h3>
                  <p className="text-sm text-slate-400 mb-3">{exp.company}</p>
                  <ul className="space-y-1.5">
                    {exp.points.map((p) => (
                      <li key={p} className="text-sm text-slate-400 flex gap-2">
                        <span className="text-accent-purple mt-1.5 w-1 h-1 rounded-full bg-accent-purple shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
