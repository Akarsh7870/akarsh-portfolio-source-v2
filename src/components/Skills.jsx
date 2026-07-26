import { motion } from 'framer-motion'
import { Cloud, CloudCog, TrendingUp, Users, Compass, Network, Code2, LayoutTemplate, GitBranch, Terminal, Sparkles } from 'lucide-react'
import { skills } from '../data/content'

const ICONS = { Cloud, CloudCog, TrendingUp, Users, Compass, Network, Code2, LayoutTemplate, GitBranch, Terminal }
import { SectionHeading } from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I build and sell with"
          desc="A blend of cloud technical skills from my MSc and hands-on project work, alongside sales and leadership skills sharpened over 2.5+ years in the field."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => {
            const Icon = ICONS[skill.icon] || Sparkles
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-5 group cursor-default"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center group-hover:from-accent-blue/40 group-hover:to-accent-purple/40 transition-colors">
                    <Icon size={18} className="text-accent-cyan" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">{skill.level}%</span>
                </div>
                <h4 className="font-medium text-white text-sm mb-3">{skill.name}</h4>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
