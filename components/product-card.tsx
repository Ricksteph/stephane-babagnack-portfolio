'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, Star, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/hooks/use-wishlist'
import { Product } from '@/lib/mock-data'

interface ProductCardProps {
  product: Product
  featured?: boolean
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { isInWishlist, addItem, removeItem } = useWishlist()
  const inWishlist = isInWishlist(product.id)

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inWishlist) {
      removeItem(product.id)
    } else {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        addedAt: new Date().toISOString(),
      })
    }
  }

  return (
    <Link href={`/products/${product.id}`}>
      <motion.div
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className="group relative h-full"
      >
        {/* Main Card */}
        <div className="glass rounded-xl overflow-hidden h-full flex flex-col transition-all duration-300">
          {/* Image Container */}
          <div className="relative overflow-hidden bg-background-secondary aspect-square">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-3"
            >
              <Button
                variant="primary"
                size="sm"
                className="rounded-full w-12 h-12 p-0"
              >
                👁️
              </Button>
            </motion.div>

            {/* Badge Container */}
            <div className="absolute top-4 left-4 flex gap-2">
              {discount > 0 && (
                <div className="bg-accent text-black px-3 py-1 rounded-full text-xs font-semibold">
                  -{discount}%
                </div>
              )}

              {product.trending_score && product.trending_score > 85 && (
                <div className="glass backdrop-blur-glass px-2 py-1 rounded-full flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-accent" />
                  <span className="text-xs text-white">Trending</span>
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWishlistToggle}
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass backdrop-blur-glass flex items-center justify-center transition-all duration-300"
            >
              <Heart
                className={`w-5 h-5 transition-all duration-300 ${
                  inWishlist
                    ? 'fill-accent text-accent'
                    : 'text-white/60 hover:text-white'
                }`}
              />
            </motion.button>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex flex-col justify-between">
            {/* Category */}
            <div className="mb-2">
              <span className="text-xs text-accent font-semibold uppercase tracking-wide">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 mb-3 group-hover:text-accent transition-colors duration-300">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(product.rating)
                        ? 'fill-accent text-accent'
                        : 'text-border'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-foreground-tertiary">
                ({product.reviews})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg font-bold text-white">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-foreground-tertiary line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Action Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-full"
            >
              <Button
                variant="glass"
                size="sm"
                className="w-full text-xs"
              >
                View Details
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
