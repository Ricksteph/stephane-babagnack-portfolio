'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Share2, ShoppingCart, Star, Check } from 'lucide-react'
import Image from 'next/image'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import {
  getProductById,
  getRelatedProducts,
  getReviewsForProduct,
  MOCK_REVIEWS,
} from '@/lib/mock-data'
import { useWishlist } from '@/hooks/use-wishlist'

interface ProductDetailPageProps {
  params: {
    id: string
  }
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = getProductById(params.id)
  const relatedProducts = getRelatedProducts(params.id, 4)
  const { isInWishlist, addItem, removeItem } = useWishlist()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const inWishlist = isInWishlist(params.id)

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="container-max py-32 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">
            Product not found
          </h1>
          <p className="text-foreground-secondary mb-8">
            The product you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button variant="primary">Back to Products</Button>
        </div>
        <Footer />
      </main>
    )
  }

  const discount = product.originalPrice
    ? Math.round(
      ((product.originalPrice - product.price) / product.originalPrice) *
      100
    )
    : 0

  const handleWishlistToggle = () => {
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
      transition: { duration: 0.6 },
    },
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="container-max py-12">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 text-sm text-foreground-tertiary mb-12"
        >
          <a href="/products" className="hover:text-white transition-colors">
            Products
          </a>
          <span>/</span>
          <a
            href={`/products?category=${product.category}`}
            className="hover:text-white transition-colors capitalize"
          >
            {product.category}
          </a>
          <span>/</span>
          <span className="text-white">{product.name}</span>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20"
        >
          {/* Image Gallery */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="relative aspect-square rounded-xl overflow-hidden glass">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />

              {/* Badges */}
              {discount > 0 && (
                <div className="absolute top-4 left-4 bg-accent text-black px-4 py-2 rounded-full font-bold">
                  -{discount}%
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === idx
                      ? 'border-accent'
                      : 'border-border hover:border-border-light'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div variants={itemVariants} className="flex flex-col">
            {/* Category & Title */}
            <div className="mb-6">
              <span className="text-xs text-accent font-semibold uppercase tracking-wide">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-accent text-accent'
                          : 'text-border'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-foreground-secondary">
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>

            {/* Price Section */}
            <div className="mb-8 pb-8 border-b border-border">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl font-bold text-white">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-2xl text-foreground-tertiary line-through">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
              <p className="text-sm text-accent font-semibold">
                Free shipping on orders over $100
              </p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-3">
                About this product
              </h3>
              <p className="text-base text-foreground-secondary leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Stock Status */}
            <div className="mb-8 p-4 glass rounded-lg">
              <div className="flex items-center gap-2 text-green-400">
                <Check className="w-5 h-5" />
                <span className="text-sm font-semibold">
                  {product.stock > 10
                    ? 'In stock - Ships within 24 hours'
                    : `Only ${product.stock} left in stock`}
                </span>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-lg bg-background-secondary">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-background-tertiary transition-colors"
                  >
                    −
                  </button>
                  <span className="px-6 text-white font-semibold">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-background-tertiary transition-colors"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-foreground-tertiary">
                  ({product.stock} available)
                </span>
              </div>

              {/* Main CTA */}
              <Button
                variant="primary"
                size="lg"
                className="w-full flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>

              {/* Secondary Actions */}
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleWishlistToggle}
                  className="flex-1 py-3 rounded-lg border border-border hover:border-accent transition-colors flex items-center justify-center gap-2"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      inWishlist
                        ? 'fill-accent text-accent'
                        : 'text-foreground-secondary'
                    }`}
                  />
                  <span className="text-sm font-medium">
                    {inWishlist ? 'Saved' : 'Save'}
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 rounded-lg border border-border hover:border-accent transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5 text-foreground-secondary" />
                  <span className="text-sm font-medium">Share</span>
                </motion.button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-foreground-tertiary mb-1">
                    Secure Checkout
                  </p>
                  <p className="text-xs font-semibold text-white">SSL Encrypted</p>
                </div>
                <div>
                  <p className="text-xs text-foreground-tertiary mb-1">
                    Quality Guaranteed
                  </p>
                  <p className="text-xs font-semibold text-white">
                    30-Day Returns
                  </p>
                </div>
                <div>
                  <p className="text-xs text-foreground-tertiary mb-1">
                    Customer Support
                  </p>
                  <p className="text-xs font-semibold text-white">24/7 Available</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Reviews Section */}
        {MOCK_REVIEWS.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 py-12 border-t border-border"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              Customer Reviews
            </h2>
            <div className="space-y-6">
              {MOCK_REVIEWS.slice(0, 3).map((review) => (
                <div
                  key={review.id}
                  className="glass rounded-lg p-6 backdrop-blur-glass"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-semibold text-white">
                        {review.author}
                      </p>
                      <div className="flex gap-1 mt-2">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-accent text-accent"
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-foreground-tertiary">
                      {review.date}
                    </span>
                  </div>
                  <p className="text-foreground-secondary leading-relaxed mb-4">
                    {review.comment}
                  </p>
                  <button className="text-xs font-semibold text-accent hover:text-accent-dark transition-colors">
                    Helpful ({review.helpful})
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-12 border-t border-border"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <Footer />
    </main>
  )
}
