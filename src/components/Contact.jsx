import { motion } from 'framer-motion'
import { Mail, ArrowUpRight } from 'lucide-react'
import { LinkedInIcon, GithubIcon } from './BrandIcons'
import { profile } from '../data/content'
import { SectionHeading } from './Reveal'
import MagneticButton from './MagneticButton'

const socials = [
  { icon: Mail, label: 'Email', href: `mailto:${profile.email}`, value: profile.email },
  { icon: LinkedInIcon, label: 'LinkedIn', href: profile.linkedin, value: '/in/akarshoraganti' },
  { icon: GithubIcon, label: 'GitHub', href: profile.github, value: '/Akarsh7870' },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          desc="Open to Cloud/Technical Services, Technical Sales, Sales Engineering, and Management roles. I usually reply within a day."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-accent-purple/20 rounded-full blur-[100px]" />
          <div className="relative grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white mb-3">
                Have a role in mind?
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
                Whether it's cloud, technical sales, or leadership — I'd love to hear about it.
                Reach out directly, no forms needed.
              </p>
              <MagneticButton
                as="a"
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan text-white font-medium text-sm shadow-lg shadow-accent-purple/20"
              >
                <Mail size={16} />
                Say Hello
              </MagneticButton>
            </div>

            <div className="space-y-3">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center justify-between glass rounded-xl px-5 py-4 hover:bg-white/[0.07] hover:border-accent-cyan/30 border border-transparent transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                        <Icon size={16} className="text-accent-cyan" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500">{s.label}</div>
                        <div className="text-sm text-slate-200">{s.value}</div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </a>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
