'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, MapPin, Clock, Youtube } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { HeroBackground } from '@/components/ui/HeroBackground'
import { GradientText } from '@/components/ui/GradientText'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema'
import { companyInfo } from '@/lib/data/company'

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Reach out to us via email',
    value: companyInfo.email,
    href: `mailto:${companyInfo.email}`,
    action: 'Send Email',
  },
  {
    icon: Linkedin,
    title: 'LinkedIn',
    description: 'Connect with us on LinkedIn',
    value: 'Patheya Technologies',
    href: companyInfo.linkedin,
    action: 'Visit LinkedIn',
    external: true,
  },
  {
    icon: Youtube,
    title: 'YouTube',
    description: 'Watch our story and product films',
    value: 'Patheya Technologies',
    href: companyInfo.youtube,
    action: 'Visit YouTube',
    external: true,
  },
  {
    icon: MapPin,
    title: 'Location',
    description: 'Find us at',
    value: companyInfo.address.full,
    detail: `Landmark: ${companyInfo.address.landmark}`,
    href: companyInfo.address.mapUrl,
    action: 'View on Google Maps',
    external: true,
  },
  {
    icon: Clock,
    title: 'Business Hours',
    description: 'We are available',
    value: 'Monday - Friday, 9:00 AM - 6:00 PM IST',
    href: '#',
    action: '',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'Home', url: 'https://patheya.tech' },
    { name: 'Contact', url: 'https://patheya.tech/contact' },
  ]

  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-brand-navy py-20">
        <HeroBackground poster="/images/hero/about.jpg" loop="about" />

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
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold tracking-tight text-white dark:text-white sm:text-5xl"
              >
                Get in <GradientText>Touch</GradientText>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-lg leading-8 text-slate-200"
              >
                Have a project in mind? Let&apos;s discuss how we can help bring your vision to life.
                Reach out to us through any of the channels below.
              </motion.p>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Contact Methods Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-slate-950">
        <Container>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2 lg:grid-cols-6"
          >
            {contactMethods.map((method, i) => {
              const Icon = method.icon
              const span = i < 3 ? 'lg:col-span-2' : i === contactMethods.length - 1 ? 'md:col-span-2 lg:col-span-3' : 'lg:col-span-3'
              return (
                <motion.div key={method.title} variants={item} className={span}>
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-xl">{method.title}</CardTitle>
                      <CardDescription className="text-base mt-2">
                        {method.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-900 dark:text-slate-100 font-medium mb-4">{method.value}</p>
                      {'detail' in method && method.detail && (
                        <p className="text-slate-600 dark:text-slate-400 text-sm -mt-2 mb-4">{method.detail}</p>
                      )}
                      {method.action && (
                        <Button
                          asChild
                          variant={method.icon === Mail ? 'primary' : 'outline'}
                        >
                          <a
                            href={method.href}
                            target={'external' in method && method.external ? '_blank' : undefined}
                            rel={'external' in method && method.external ? 'noopener noreferrer' : undefined}
                          >
                            {method.action}
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16 sm:py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Start Your Project?
            </h2>
            <p className="mt-4 text-lg text-primary-100 max-w-2xl mx-auto">
              Whether you have a detailed project plan or just an idea, we&apos;re here to help.
              Let&apos;s have a conversation about how we can work together.
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-primary-600 hover:bg-slate-100 border-white"
                asChild
              >
                <a href={`mailto:${companyInfo.email}`}>Send Us an Email</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white hover:bg-white/10"
                asChild
              >
                <a
                  href={companyInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </section>
    </>
  )
}
