import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, Cloud, Sparkles } from 'lucide-react'
import { profile } from '../data/content'
import { useTypingEffect } from '../hooks/useTypingEffect'
import MagneticButton from './MagneticButton'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const typed = useTypingEffect(profile.roles, { typeSpeed: 70, deleteSpeed: 35, pause: 1600 })

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-32 pb-20">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="wrap max-w-6xl mx-auto px-6 grid md:grid-cols-[1.2fr,0.8fr] gap-14 items-center"
      >
        <div>
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-slate-300 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Open to work &middot; {profile.location}
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-bold text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.05] tracking-tight text-white"
          >
            Hi, I'm {profile.name.split(' ')[0]}
            <span className="block text-gradient">building at the edge of</span>
            <span className="block">cloud &amp; sales.</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-6 h-8 flex items-center text-lg md:text-xl font-display text-slate-300"
          >
            <span className="text-accent-cyan mr-2">&gt;</span>
            <span>{typed}</span>
            <span className="w-[2px] h-6 bg-accent-cyan ml-1 animate-pulse" />
          </motion.div>

          <motion.p variants={item} className="mt-6 text-slate-400 max-w-xl leading-relaxed">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan text-white font-medium text-sm shadow-lg shadow-accent-purple/20 hover:shadow-accent-purple/40"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass text-white font-medium text-sm hover:bg-white/10"
            >
              <Mail size={16} />
              Contact Me
            </MagneticButton>

            <MagneticButton
              as="a"
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-slate-200 font-medium text-sm hover:border-white/30 hover:bg-white/5"
            >
              <Download size={16} />
              Download Resume
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div variants={item} className="relative flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <motion.div
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent-blue/40 via-accent-purple/40 to-accent-cyan/40 blur-2xl"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="relative w-full h-full rounded-[2.5rem] glass-strong gradient-border flex items-center justify-center overflow-hidden">
              <span className="font-display text-6xl md:text-7xl font-bold text-gradient select-none">
                AO
              </span>
            </div>

            <motion.div
              className="absolute -top-5 -left-6 glass rounded-2xl p-3 shadow-xl"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Cloud size={22} className="text-accent-cyan" />
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -right-4 glass rounded-2xl p-3 shadow-xl"
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <Sparkles size={22} className="text-accent-purple" />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Scroll
        <div className="w-5 h-8 rounded-full border border-slate-600 flex justify-center pt-1.5">
          <div className="w-1 h-1.5 rounded-full bg-slate-400" />
        </div>
      </motion.div>
    </section>
  )
}
