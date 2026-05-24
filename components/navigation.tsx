'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, Heart, ShoppingCart, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/hooks/use-wishlist'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { totalItems } = useWishlist()

  const navItems = [
    { label: 'Products', href: '/products' },
    { label: 'Trending', href: '/trending' },
    { label: 'Categories', href: '/categories' },
    { label: 'About', href: '/about' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Glass Blur Background */}
      <div className="absolute inset-0 glass bg-background/80 backdrop-blur-glass border-b border-border" />

      <nav className="relative container-max py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold text-accent tracking-tight"
          >
            LUXE
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <motion.span
                whileHover={{ color: '#E8D5C4' }}
                className="text-sm font-medium text-foreground-secondary cursor-pointer transition-colors"
              >
                {item.label}
              </motion.span>
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-background-secondary rounded-lg transition-colors"
          >
            <Search className="w-5 h-5 text-white" />
          </motion.button>

          {/* Wishlist */}
          <Link href="/wishlist">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 hover:bg-background-secondary rounded-lg transition-colors"
            >
              <Heart className="w-5 h-5 text-white" />
              {totalItems() > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-black text-xs rounded-full flex items-center justify-center font-bold">
                  {totalItems()}
                </span>
              )}
            </motion.button>
          </Link>

          {/* Cart */}
          <Link href="/checkout">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 hover:bg-background-secondary rounded-lg transition-colors"
            >
              <ShoppingCart className="w-5 h-5 text-white" />
            </motion.button>
          </Link>

          {/* Mobile Menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-background border-b border-border"
      >
        <div className="container-max py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
            >
              <span className="text-sm font-medium text-foreground-secondary block py-2">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </header>
  )
}
