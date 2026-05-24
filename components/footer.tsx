'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Mail, Linkedin, Twitter, Instagram } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Products',
      links: [
        { label: 'All Products', href: '/products' },
        { label: 'Trending', href: '/trending' },
        { label: 'Categories', href: '/categories' },
        { label: 'Collections', href: '/collections' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
        { label: 'Press', href: '/press' },
      ],
    },
    {
      title: 'Affiliate',
      links: [
        { label: 'Become Affiliate', href: '/affiliate' },
        { label: 'Analytics', href: '/affiliate/analytics' },
        { label: 'Support', href: '/affiliate/support' },
        { label: 'Guidelines', href: '/affiliate/guidelines' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
        { label: 'Sitemap', href: '/sitemap' },
      ],
    },
  ]

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:hello@luxe.app', label: 'Email' },
  ]

  return (
    <footer className="bg-background-secondary border-t border-border">
      {/* Main Footer */}
      <div className="container-max py-16 md:py-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 mb-16 pb-16 border-b border-border">
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <h3 className="text-2xl font-bold text-accent mb-3">LUXE</h3>
            <p className="text-sm text-foreground-tertiary leading-relaxed">
              Premium affiliate marketplace for curated product discovery.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg hover:bg-background-tertiary transition-colors"
                  >
                    <Icon className="w-5 h-5 text-accent" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <motion.span
                        whileHover={{ color: '#E8D5C4', x: 4 }}
                        className="text-sm text-foreground-tertiary hover:text-accent transition-all duration-300 inline-block"
                      >
                        {link.label}
                      </motion.span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs text-foreground-tertiary"
          >
            © {currentYear} LUXE. All rights reserved. | Crafted with excellence.
          </motion.p>

          {/* Language/Region Selector (Optional) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 text-xs text-foreground-tertiary"
          >
            <select className="bg-background-tertiary border border-border rounded-lg px-3 py-2 text-white hover:border-border-light transition-colors cursor-pointer">
              <option>English</option>
              <option>Español</option>
              <option>Français</option>
              <option>Deutsch</option>
            </select>
            <select className="bg-background-tertiary border border-border rounded-lg px-3 py-2 text-white hover:border-border-light transition-colors cursor-pointer">
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
              <option>JPY</option>
            </select>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
