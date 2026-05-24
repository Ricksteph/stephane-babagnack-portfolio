'use client'

import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Grid3x3, List } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data'

type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest' | 'trending'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let products = MOCK_PRODUCTS

    // Category filter
    if (selectedCategory !== 'all') {
      products = products.filter((p) => p.category === selectedCategory)
    }

    // Price range filter
    products = products.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Sorting
    switch (sortBy) {
      case 'price-low':
        return products.sort((a, b) => a.price - b.price)
      case 'price-high':
        return products.sort((a, b) => b.price - a.price)
      case 'newest':
        return products.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )
      case 'trending':
        return products.sort(
          (a, b) => (b.trending_score || 0) - (a.trending_score || 0)
        )
      case 'featured':
      default:
        return products.sort((a, b) => (b.is_featured ? 1 : -1))
    }
  }, [selectedCategory, sortBy, priceRange])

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

      {/* Header */}
      <div className="pt-32 pb-16 border-b border-border">
        <div className="container-max">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4"
          >
            Discover Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground-secondary max-w-2xl"
          >
            Explore our curated collection of premium products. Filter, sort, and find exactly what you&apos;re looking for.
          </motion.p>
        </div>
      </div>

      <div className="container-max py-12">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-64 flex-shrink-0"
          >
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">
                  Categories
                </h3>
                <div className="space-y-2">
                  <motion.button
                    whileHover={{ x: 4 }}
                    onClick={() => setSelectedCategory('all')}
                    className={`block text-sm transition-colors ${
                      selectedCategory === 'all'
                        ? 'text-accent font-semibold'
                        : 'text-foreground-tertiary hover:text-white'
                    }`}
                  >
                    All Products
                  </motion.button>
                  {CATEGORIES.map((cat) => (
                    <motion.button
                      key={cat.id}
                      whileHover={{ x: 4 }}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`block text-sm transition-colors ${
                        selectedCategory === cat.id
                          ? 'text-accent font-semibold'
                          : 'text-foreground-tertiary hover:text-white'
                      }`}
                    >
                      {cat.name}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">
                  Price Range
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([
                          parseInt(e.target.value),
                          priceRange[1],
                        ])
                      }
                      className="w-full bg-background-secondary border border-border rounded-lg px-3 py-2 text-white text-sm"
                      placeholder="Min"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([
                          priceRange[0],
                          parseInt(e.target.value),
                        ])
                      }
                      className="w-full bg-background-secondary border border-border rounded-lg px-3 py-2 text-white text-sm"
                      placeholder="Max"
                    />
                  </div>
                  <div className="text-xs text-foreground-tertiary pt-2">
                    ${priceRange[0]} - ${priceRange[1]}
                  </div>
                </div>
              </div>

              {/* View Mode Toggle */}
              <div className="pt-4 border-t border-border">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">
                  View
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-accent text-black'
                        : 'bg-background-secondary text-white hover:bg-background-tertiary'
                    }`}
                  >
                    <Grid3x3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'list'
                        ? 'bg-accent text-black'
                        : 'bg-background-secondary text-white hover:bg-background-tertiary'
                    }`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between mb-8 pb-6 border-b border-border"
            >
              <p className="text-sm text-foreground-secondary">
                Showing {filteredAndSortedProducts.length} products
              </p>
              <div className="flex items-center gap-3">
                <label className="text-sm text-foreground-secondary">Sort:</label>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none bg-background-secondary border border-border rounded-lg px-4 py-2 text-white text-sm pr-10 cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="trending">Trending</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-tertiary pointer-events-none" />
                </div>
              </div>
            </motion.div>

            {/* Products Grid/List */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}
            >
              {filteredAndSortedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  custom={index}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>

            {/* Empty State */}
            {filteredAndSortedProducts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 text-center"
              >
                <p className="text-lg text-foreground-tertiary mb-4">
                  No products found matching your filters.
                </p>
                <Button
                  variant="glass"
                  onClick={() => {
                    setSelectedCategory('all')
                    setSortBy('featured')
                    setPriceRange([0, 1000])
                  }}
                >
                  Reset Filters
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
