import { motion } from 'framer-motion'
import { Award, Users2, TrendingUp, Layers3 } from 'lucide-react'
import { useCounter } from '../hooks/useCounter'
import { SectionHeading } from './Reveal'

const items = [
  { icon: TrendingUp, value: 2.5, suffix: '+', label: 'Years of Experience', decimals: 1 },
  { icon: Award, value: 150, suffix: '%+', label: 'Monthly Sales Target Achievement', decimals: 0 },
  { icon: Users2, value: 7, suffix: '', label: 'Team Members Led', decimals: 0 },
  { icon: Layers3, value: 6, suffix: '+', label: 'Employee of the Month Awards', decimals: 0 },
]

function Counter({ item }) {
  const { ref, value } = useCounter(item.value)
  const display = item.decimals ? value.toFixed(item.decimals) : Math.round(value)
  const Icon = item.icon

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -6 }}
      className="glass-strong rounded-3xl p-8 text-center relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/0 via-accent-purple/0 to-accent-cyan/0 group-hover:from-accent-blue/10 group-hover:via-accent-purple/10 group-hover:to-accent-cyan/10 transition-all duration-500" />
      <div className="relative">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-white/5 flex items-center justify-center mb-5">
          <Icon size={22} className="text-accent-cyan" />
        </div>
        <div className="font-display text-4xl md:text-5xl font-bold text-gradient">
          {display}
          {item.suffix}
        </div>
        <div className="text-sm text-slate-400 mt-3">{item.label}</div>
      </div>
    </motion.div>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Results, not just responsibilities"
          desc="Verified numbers from my time at eir Ireland and my MSc research — nothing embellished."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it) => (
            <Counter key={it.label} item={it} />
          ))}
        </div>
      </div>
    </section>
  )
}
