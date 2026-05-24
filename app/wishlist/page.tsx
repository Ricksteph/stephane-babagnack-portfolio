'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Heart, ArrowRight } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/hooks/use-wishlist'

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlist()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-32 pb-16 border-b border-border">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <Heart className="w-8 h-8 text-accent fill-accent" />
            <h1 className="text-5xl md:text-6xl font-bold text-white">
              Your Wishlist
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground-secondary"
          >
            {items.length} item{items.length !== 1 ? 's' : ''} saved
          </motion.p>
        </div>
      </div>

      <div className="container-max py-16">
        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-2 space-y-4"
            >
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  layout
                  className="glass rounded-xl p-6 flex gap-6 items-start group hover:bg-glass-secondary transition-all duration-300"
                >
                  {/* Image */}
                  <Link href={`/products/${item.id}`} className="flex-shrink-0">
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden bg-background-secondary">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link href={`/products/${item.id}`}>
                        <h3 className="text-lg font-semibold text-white hover:text-accent transition-colors group-hover:text-accent mb-2 line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-foreground-tertiary">
                        Added{' '}
                        {new Date(item.addedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>

                    <div className="flex items-end justify-between mt-4">
                      <span className="text-2xl font-bold text-accent">
                        ${item.price}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => removeItem(item.id)}
                        className="p-2 rounded-lg hover:bg-red-500/20 text-red-400 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="glass rounded-xl p-8 sticky top-24 space-y-6 backdrop-blur-glass">
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4">
                    Order Summary
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground-secondary">Subtotal</span>
                      <span className="text-white font-medium">
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground-secondary">Shipping</span>
                      <span className="text-accent font-medium">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground-secondary">Tax</span>
                      <span className="text-white font-medium">
                        ${(totalPrice * 0.08).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between mb-6">
                    <span className="text-lg font-semibold text-white">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-accent">
                      ${(totalPrice * 1.08).toFixed(2)}
                    </span>
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }}>
                    <Link href="/checkout">
                      <Button
                        variant="primary"
                        size="lg"
                        className="w-full flex items-center justify-center gap-2"
                      >
                        Proceed to Checkout
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                    </Link>
                  </motion.div>

                  <Button
                    variant="ghost"
                    size="lg"
                    className="w-full mt-3"
                  >
                    <Link href="/products" className="w-full">
                      Continue Shopping
                    </Link>
                  </Button>
                </div>

                <button
                  onClick={() => clearWishlist()}
                  className="w-full text-sm text-red-400 hover:text-red-300 transition-colors py-2"
                >
                  Clear Wishlist
                </button>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <Heart className="w-16 h-16 text-foreground-tertiary mx-auto mb-6 opacity-50" />
            <h2 className="text-3xl font-bold text-white mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-foreground-secondary mb-8 max-w-md mx-auto">
              Start adding products to your wishlist to save your favorite items
              and come back to them later.
            </p>
            <Link href="/products">
              <Button
                variant="primary"
                size="lg"
                className="flex items-center gap-2 mx-auto"
              >
                Explore Products
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        )}
      </div>

      <Footer />
    </main>
  )
}
