'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Flame } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { MOCK_PRODUCTS } from '@/lib/mock-data'

type TimeRange = '24h' | '7d' | '30d'

export default function TrendingPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('7d')

  // Simulate trending data based on time range
  const getTrendingProducts = () => {
    return MOCK_PRODUCTS.filter((p) => p.trending_score && p.trending_score > 75)
      .sort((a, b) => (b.trending_score || 0) - (a.trending_score || 0))
  }

  const trendingProducts = getTrendingProducts()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.05, 0.1, 0.05],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(232,213,196,0.2) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="container-max relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity }}>
              <Flame className="w-8 h-8 text-accent" />
            </motion.div>
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">
              Viral Discoveries
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Trending Now
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-foreground-secondary max-w-2xl mb-8"
          >
            Discover the hottest products taking the world by storm. Real-time trending algorithm powered by AI and customer behavior analytics.
          </motion.p>

          {/* Time Range Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 flex-wrap"
          >
            {(['24h', '7d', '30d'] as const).map((range) => (
              <motion.button
                key={range}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTimeRange(range)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  timeRange === range
                    ? 'bg-accent text-black shadow-glow-lg'
                    : 'glass text-white hover:border-accent'
                }`}
              >
                {range === '24h' && 'Last 24 Hours'}
                {range === '7d' && 'This Week'}
                {range === '30d' && 'This Month'}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="container-max py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {[
            {
              label: 'Trending Products',
              value: trendingProducts.length,
              icon: TrendingUp,
            },
            {
              label: 'Avg. Rating',
              value: '4.7',
              icon: () => <span className="text-2xl">⭐</span>,
            },
            {
              label: 'Total Saved',
              value: '12K+',
              icon: () => <span className="text-2xl">💝</span>,
            },
          ].map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className="glass rounded-xl p-6 backdrop-blur-glass"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-background-tertiary">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground-tertiary uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {typeof stat.value === 'string' ? stat.value : stat.value}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Products Grid */}
      <div className="container-max pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {trendingProducts.map((product, index) => (
            <motion.div key={product.id} variants={itemVariants}>
              <motion.div
                initial={{ scale: 0.95 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <ProductCard product={product} />

                {/* Trending Badge */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}
                  className="absolute -top-4 -right-4 z-10"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-accent rounded-full blur-md opacity-30 animate-pulse" />
                    <div className="relative bg-accent text-black w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg">
                      #{index + 1}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-background-secondary border-y border-border py-16"
      >
        <div className="container-max text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join Thousands of Trendsetters
          </h2>
          <p className="text-lg text-foreground-secondary mb-8 max-w-2xl mx-auto">
            Get notified when new trending products are discovered. Stay ahead of the curve with our AI-powered discovery engine.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-8 py-4 bg-accent text-black rounded-lg font-semibold shadow-glow-lg hover:shadow-glow-lg"
          >
            Enable Notifications
          </motion.button>
        </div>
      </motion.div>

      <Footer />
    </main>
  )
}
