import { motion } from 'framer-motion'
import { profile, stats, strengths, timeline } from '../data/content'
import { useCounter } from '../hooks/useCounter'
import Reveal, { SectionHeading } from './Reveal'

function StatCard({ stat }) {
  const { ref, value } = useCounter(stat.value)
  const display = Number.isInteger(stat.value) ? Math.round(value) : value.toFixed(1)
  return (
    <div ref={ref} className="glass rounded-2xl p-6 text-center hover:bg-white/[0.06] transition-colors">
      <div className="font-display text-3xl md:text-4xl font-bold text-gradient">
        {display}
        {stat.suffix}
      </div>
      <div className="text-xs text-slate-400 mt-2 uppercase tracking-wide">{stat.label}</div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="About Me"
          title="A hybrid profile: cloud technical skills, proven sales leadership"
          desc={`Based in ${profile.location}, I combine an MSc in Cloud Computing with hands-on AWS project work and a track record of leading people and revenue.`}
        />

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <Reveal type="left">
              <h3 className="font-display text-xl font-semibold text-white mb-6">My Journey</h3>
            </Reveal>
            <div className="relative pl-8 border-l border-white/10 space-y-10">
              {timeline.map((t, i) => (
                <Reveal key={t.title} type="left" delay={i * 0.08} className="relative">
                  <span className="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-base-950 border-2 border-accent-cyan" />
                  <span className="text-xs font-semibold text-accent-cyan uppercase tracking-wide">{t.year}</span>
                  <h4 className="font-display text-white font-semibold mt-1">{t.title}</h4>
                  <p className="text-sm text-slate-400">{t.place}</p>
                  <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal type="right">
              <h3 className="font-display text-xl font-semibold text-white mb-6">By the Numbers</h3>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 mb-12">
              {stats.map((s) => (
                <StatCard key={s.label} stat={s} />
              ))}
            </div>

            <Reveal type="right" delay={0.15}>
              <h3 className="font-display text-xl font-semibold text-white mb-6">Strengths</h3>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-4">
              {strengths.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass rounded-xl p-4 hover:border-accent-purple/40 border border-transparent transition-colors"
                >
                  <h4 className="font-semibold text-white text-sm">{s.title}</h4>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
