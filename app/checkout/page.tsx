'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, ShoppingCart, Check } from 'lucide-react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'

export default function CheckoutPage() {
  const [step, setStep] = useState<'cart' | 'shipping' | 'payment' | 'confirmation'>(
    'payment'
  )
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep('confirmation')
  }

  const orderTotal = 899.99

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

  if (step === 'confirmation') {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="container-max py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.div
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.6 }}
              className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mx-auto mb-6"
            >
              <Check className="w-10 h-10 text-black" />
            </motion.div>

            <h1 className="text-5xl font-bold text-white mb-4">
              Order Confirmed
            </h1>
            <p className="text-lg text-foreground-secondary mb-8">
              Thank you for your purchase! Your order has been successfully placed and will be shipped within 24 hours.
            </p>

            <div className="glass rounded-xl p-8 mb-8 backdrop-blur-glass">
              <p className="text-sm text-foreground-tertiary uppercase tracking-wide mb-2">
                Order Number
              </p>
              <p className="text-3xl font-bold text-accent mb-6">#LUXE-2024-78934</p>

              <div className="space-y-3 text-left">
                <div className="flex justify-between">
                  <span className="text-foreground-secondary">Email:</span>
                  <span className="text-white">{formData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground-secondary">Subtotal:</span>
                  <span className="text-white">${(orderTotal - 72).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground-secondary">Shipping:</span>
                  <span className="text-accent">FREE</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 mt-3">
                  <span className="text-white font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-accent">
                    ${orderTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: '📧', label: 'Confirmation email sent' },
                { icon: '📦', label: 'Tracking info available' },
                { icon: '🔄', label: '30-day returns' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="glass rounded-lg p-4 backdrop-blur-glass text-center"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-xs text-foreground-secondary">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <Button variant="primary" size="lg">
              Back to Store
            </Button>
          </motion.div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-32 pb-16 border-b border-border">
        <div className="container-max">
          <h1 className="text-5xl md:text-6xl font-bold text-white">Checkout</h1>
        </div>
      </div>

      <div className="container-max py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Checkout Form */}
          <motion.form
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-8"
          >
            {/* Payment Section */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <Lock className="w-6 h-6 text-accent" />
                Payment Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-background-secondary border border-border rounded-lg px-4 py-3 text-white placeholder-foreground-tertiary focus:border-accent outline-none transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full bg-background-secondary border border-border rounded-lg px-4 py-3 text-white placeholder-foreground-tertiary focus:border-accent outline-none transition-colors"
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full bg-background-secondary border border-border rounded-lg px-4 py-3 text-white placeholder-foreground-tertiary focus:border-accent outline-none transition-colors"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  className="w-full bg-background-secondary border border-border rounded-lg px-4 py-3 text-white placeholder-foreground-tertiary focus:border-accent outline-none transition-colors"
                  placeholder="4242 4242 4242 4242"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    name="cardExpiry"
                    value={formData.cardExpiry}
                    onChange={handleInputChange}
                    className="w-full bg-background-secondary border border-border rounded-lg px-4 py-3 text-white placeholder-foreground-tertiary focus:border-accent outline-none transition-colors"
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    CVC
                  </label>
                  <input
                    type="text"
                    name="cardCVC"
                    value={formData.cardCVC}
                    onChange={handleInputChange}
                    className="w-full bg-background-secondary border border-border rounded-lg px-4 py-3 text-white placeholder-foreground-tertiary focus:border-accent outline-none transition-colors"
                    placeholder="123"
                    required
                  />
                </div>
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full flex items-center justify-center gap-2"
              >
                <Lock className="w-5 h-5" />
                Complete Purchase - ${orderTotal.toFixed(2)}
              </Button>
              <p className="text-xs text-foreground-tertiary text-center mt-4">
                Secure payment powered by Stripe. Your card information is encrypted.
              </p>
            </motion.div>
          </motion.form>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass rounded-xl p-8 sticky top-24 backdrop-blur-glass space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Order Summary
              </h3>

              <div className="space-y-4 pb-4 border-b border-border">
                {[
                  { name: 'Premium Wireless Headphones Pro', price: 349 },
                  { name: 'Designer Sunglasses', price: 299 },
                  { name: 'Smart Coffee Maker Pro', price: 249 },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-foreground-secondary line-clamp-1">
                      {item.name}
                    </span>
                    <span className="text-white font-medium flex-shrink-0 ml-2">
                      ${item.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground-secondary">Subtotal</span>
                  <span className="text-white font-medium">
                    ${(orderTotal - 72).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground-secondary">Shipping</span>
                  <span className="text-accent font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground-secondary">Tax</span>
                  <span className="text-white font-medium">$72.00</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-between">
                <span className="text-white font-bold">Total</span>
                <span className="text-3xl font-bold text-accent">
                  ${orderTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
