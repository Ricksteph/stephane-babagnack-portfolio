'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Flame } from 'lucide-react'
import { TRENDING_PRODUCTS } from '@/lib/mock-data'
import { ProductCard } from './product-card'

export function TrendingSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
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
    <section className="py-20 md:py-32 relative">
      <div className="container-max">
        {/* Header with Icons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 mb-4"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-accent"
            >
              <Flame className="w-6 h-6" />
            </motion.div>
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">
              Viral Discoveries
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Trending Now
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-foreground-secondary max-w-2xl"
          >
            Discover products that are taking the world by storm. Real-time trending algorithm powered by AI insights and customer behavior.
          </motion.p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {TRENDING_PRODUCTS.slice(0, 5).map((product, index) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className={index === 0 ? 'md:col-span-2 md:row-span-2' : ''}
            >
              {index === 0 ? (
                // Featured Trending Item (Large)
                <div className="h-full group relative overflow-hidden glass rounded-xl">
                  <div className="relative h-full aspect-auto md:aspect-auto flex flex-col">
                    <div className="relative h-80 md:h-full overflow-hidden bg-background-secondary">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300" />
                    </div>

                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        <span className="text-xs text-accent font-semibold uppercase">
                          Viral Hit
                        </span>
                        <h3 className="text-2xl font-bold text-white mt-2 mb-3 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-sm text-foreground-secondary line-clamp-3">
                          {product.description}
                        </p>
                      </div>
                      <div className="flex items-end justify-between mt-6">
                        <div>
                          <p className="text-2xl font-bold text-accent">
                            ${product.price}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <TrendingUp className="w-4 h-4 text-accent" />
                            <span className="text-xs text-white">
                              {product.trending_score}% trending
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <ProductCard product={product} />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
