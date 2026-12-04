'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { HeroBackground } from '@/components/ui/HeroBackground'
import { ShowreelModal } from '@/components/ui/ShowreelModal'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-20">
      {/* Living-data background loop (desktop) / still (mobile, reduced motion) */}
      <HeroBackground poster="/images/hero/home.jpg" loop="home" fadeDark="slate-800" />

      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative max-w-4xl mx-auto bg-slate-950/45 backdrop-blur-md border border-white/15 rounded-3xl shadow-2xl shadow-black/40 p-8 sm:p-12 md:p-16"
        >
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              Where <span className="text-brand-green-hi">human wisdom</span> meets{' '}
              <span className="text-brand-blue-hi">AI precision.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="mt-5 text-xl font-semibold text-white"
            >
              Build at the speed of innovation.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="mt-4 text-lg leading-8 text-slate-200 max-w-2xl mx-auto"
            >
              Strategic consulting, intelligent analytics, forecasting and Gen AI products that help
              decision-makers turn raw data into decisions, and the software to put them to work.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              className="mt-10 flex items-center justify-center gap-4 flex-wrap"
            >
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" asChild>
                <Link href="/about">
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <ShowreelModal />
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white ring-1 ring-inset ring-white/25 backdrop-blur transition-colors hover:bg-white/20"
              >
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-900">Products</span>
                See the software we build and run
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
