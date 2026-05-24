'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-10 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(232,213,196,0.3) 0%, transparent 70%)',
          }}
        />
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, -100, 0],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 25, repeat: Infinity, delay: 2 }}
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(232,213,196,0.2) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? 'visible' : 'hidden'}
        className="relative z-10 container-max text-center flex flex-col items-center"
      >
        {/* Overline */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            Discover Premium Products
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 text-balance"
        >
          <span className="text-white">Curated Shopping</span>
          <br />
          <motion.span
            animate={{ color: ['#E8D5C4', '#D4B8A0', '#E8D5C4'] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block"
          >
            Reimagined
          </motion.span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-foreground-secondary max-w-2xl mb-12 text-balance leading-relaxed"
        >
          Immerse yourself in a marketplace where every product tells a story. Curated collections, AI-powered recommendations, and editorial storytelling.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link href="/products">
            <Button
              variant="primary"
              size="lg"
              className="group"
            >
              Explore Now
              <motion.span
                groupHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-5 h-5 ml-2" />
              </motion.span>
            </Button>
          </Link>
          <Button
            variant="glass"
            size="lg"
          >
            Watch Demo
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-8 md:gap-16 pt-8 border-t border-border"
        >
          {[
            { number: '10K+', label: 'Products' },
            { number: '50K+', label: 'Happy Customers' },
            { number: '98%', label: 'Satisfaction' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                className="text-3xl md:text-4xl font-bold text-accent mb-2"
              >
                {stat.number}
              </motion.div>
              <p className="text-xs md:text-sm text-foreground-tertiary uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border border-accent rounded-full flex items-center justify-center">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-accent rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
