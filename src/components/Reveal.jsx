import { motion } from 'framer-motion'

const variants = {
  up: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -40 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -40 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.88 }, show: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
}

export default function Reveal({
  children,
  as = 'div',
  type = 'up',
  delay = 0,
  duration = 0.7,
  className = '',
  once = true,
  amount = 0.25,
}) {
  const Comp = motion[as] || motion.div
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={variants[type]}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  )
}

export function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="max-w-2xl mb-14">
      <Reveal type="fade">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent-cyan">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3 tracking-tight">
          {title}
        </h2>
      </Reveal>
      {desc && (
        <Reveal delay={0.2}>
          <p className="text-slate-400 mt-4 leading-relaxed">{desc}</p>
        </Reveal>
      )}
    </div>
  )
}
