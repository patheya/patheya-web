'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Linkedin, Mail, MapPin, Youtube } from 'lucide-react'
import { useTheme } from 'next-themes'
import { companyInfo } from '@/lib/data/company'
import { industries } from '@/lib/data/industries'
import { products } from '@/lib/data/products'

const navigation = {
  company: [
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ],
  services: [
    { name: 'Software Development', href: '/services/software-development' },
    { name: 'Mobile App Development', href: '/services/mobile-app-development' },
    { name: 'Cloud & DevOps', href: '/services/cloud-devops' },
    { name: 'Business Consultancy', href: '/services/business-consultancy' },
    { name: 'AI & Machine Learning', href: '/services/ai-ml-solutions' },
    { name: 'Data Analytics & Insights', href: '/services/data-analytics' },
  ],
  contact: [
    {
      name: 'connect@patheya.tech',
      href: 'mailto:connect@patheya.tech',
      icon: Mail,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/patheya-technologies',
      icon: Linkedin,
    },
    {
      name: `${companyInfo.address.locality}, ${companyInfo.address.city}, Bharat`,
      href: companyInfo.address.mapUrl,
      icon: MapPin,
    },
  ],
}

export function Footer() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <footer className="print:hidden bg-slate-900 dark:bg-slate-950 text-slate-300 dark:text-slate-400 transition-colors" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-5 xl:gap-8">
          {/* Brand section */}
          <div className="space-y-4">
            <Link href="/" className="block">
              {mounted ? (
                <Image
                  src={resolvedTheme === 'dark' ? '/images/logo-light.png' : '/images/logo-light.png'}
                  alt="Patheya Technologies"
                  width={200}
                  height={50}
                  className="h-10 w-auto transition-opacity duration-300"
                />
              ) : (
                <div className="h-10 w-[200px]" />
              )}
            </Link>
            <p className="text-base text-slate-400 dark:text-slate-500 max-w-xs">
              Building at the speed of innovation. Your trusted partner for software development and IT consultancy.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/company/patheya-technologies"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-200 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href={companyInfo.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-200 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-6 w-6" />
              </a>
              <a
                href="mailto:connect@patheya.tech"
                className="text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-200 transition-colors"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Links sections */}
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:col-span-4 xl:mt-0">
            {/* Company links */}
            <div>
              <h3 className="text-sm font-semibold leading-6 text-white dark:text-slate-100">Company</h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm leading-6 text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-200 transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services links */}
            <div>
              <h3 className="text-sm font-semibold leading-6 text-white dark:text-slate-100">Services</h3>
              <ul role="list" className="mt-4 space-y-3">
                {navigation.services.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm leading-6 text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-200 transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries links */}
            <div>
              <h3 className="text-sm font-semibold leading-6 text-white dark:text-slate-100">Industries</h3>
              <ul role="list" className="mt-4 space-y-3">
                {industries.map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="text-sm leading-6 text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-200 transition-colors"
                    >
                      {industry.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products links */}
            <div>
              <h3 className="text-sm font-semibold leading-6 text-white dark:text-slate-100">Products</h3>
              <ul role="list" className="mt-4 space-y-3">
                {products.map((product) => (
                  <li key={product.slug} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-sm leading-6 text-slate-400 hover:text-white dark:text-slate-500 dark:hover:text-slate-200 transition-colors"
                    >
                      {product.name}
                    </Link>
                    {product.status === 'coming-soon' && (
                      <span className="whitespace-nowrap rounded-full bg-amber-400/10 px-2 py-0.5 text-xs font-medium text-amber-300 ring-1 ring-inset ring-amber-400/20">
                        Coming soon
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 border-t border-slate-800 dark:border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-2 text-sm text-slate-400 dark:text-slate-500">
              <MapPin className="h-4 w-4" />
              <a
                href={companyInfo.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {companyInfo.address.full}
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-400 dark:text-slate-500 md:mt-0">
              &copy; {new Date().getFullYear()} Patheya Technologies. All rights reserved.
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-1 text-xs text-slate-500 dark:text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-4">
            <span>GSTIN: {companyInfo.gstNumber}</span>
            <span>CIN: {companyInfo.cin}</span>
            <span>GeM Seller ID: {companyInfo.gemRegistrationId}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
