'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { HeroBackground } from '@/components/ui/HeroBackground'
import { CodeScrollPanel } from '@/components/effects/CodeScrollPanel'

export function ServiceHeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-16 sm:py-32">
      {/* Pipeline-flow background loop (desktop) / still (mobile, reduced motion) */}
      <HeroBackground poster="/images/hero/services.jpg" loop="services" />

      <Container>
        <div className="relative z-10">
          {/* Code scroll panel - positioned above hero content */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-8"
          >
            <CodeScrollPanel />
          </motion.div>

          {/* Glassmorphic hero content panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative max-w-4xl mx-auto"
          >
            {/* Glassmorphic card */}
            <div className="relative bg-slate-950/45 backdrop-blur-xl border border-white/15 rounded-3xl shadow-2xl shadow-black/20 p-8 sm:p-12 md:p-16">
              {/* Gradient border glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-green/20 via-transparent to-brand-blue/25 -z-10 blur-xl" />

              <div className="text-center relative">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="inline-block mb-4"
                >
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-brand-green/10 text-brand-green-hi border border-brand-green/30">
                    <span className="w-2 h-2 rounded-full bg-brand-green-hi mr-2 animate-pulse" />
                    Build at the speed of innovation
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
                >
                  Our{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-hi to-brand-green-hi">
                    Services
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="mt-6 text-lg leading-8 text-slate-300 max-w-2xl mx-auto"
                >
                  Comprehensive technology solutions tailored to your business needs. From concept to deployment,
                  we handle every aspect of your digital transformation.
                </motion.p>

                {/* Tech stack indicators */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="mt-8 flex flex-wrap justify-center gap-3"
                >
                  {['React', 'Node.js', 'AWS', 'Python', 'Kubernetes'].map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                      className="px-3 py-1 text-xs font-mono text-blue-300 bg-blue-950/50 border border-blue-500/30 rounded-md"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Bottom floating particles effect */}
          <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-primary-400/40 rounded-full"
                style={{
                  left: `${20 + i * 15}%`,
                  bottom: 0,
                }}
                animate={{
                  y: [-20, -80, -20],
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.5,
                }}
              />
            ))}
          </div>
        </div>
      </Container>

      {/* Add custom CSS animation for gradient shift */}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(10%, -5%) scale(1.1);
          }
          66% {
            transform: translate(-5%, 5%) scale(0.95);
          }
        }

        .animate-gradient-shift {
          animation: gradient-shift 15s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
