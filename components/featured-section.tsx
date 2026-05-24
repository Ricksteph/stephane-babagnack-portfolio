'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FEATURED_PRODUCTS } from '@/lib/mock-data'
import { ProductCard } from './product-card'

export function FeaturedSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
        duration: 0.6,
      },
    },
  }

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="container-max">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <motion.span
            variants={itemVariants}
            className="text-xs uppercase tracking-widest text-accent font-semibold"
          >
            Curated Collections
          </motion.span>
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6"
          >
            Editor's Picks
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-foreground-secondary max-w-2xl"
          >
            Hand-selected products that define quality, innovation, and timeless design. Each item has been carefully curated by our team of experts.
          </motion.p>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURED_PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              custom={index}
            >
              <ProductCard product={product} featured />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute -top-40 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(232,213,196,0.1) 0%, transparent 70%)',
        }}
      />
    </section>
  )
}
