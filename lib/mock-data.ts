export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  image: string
  images: string[]
  rating: number
  reviews: number
  affiliate_url: string
  trending_score?: number
  tags: string[]
  stock: number
  created_at: string
  is_featured: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  color: string
}

export const CATEGORIES: Category[] = [
  {
    id: 'tech',
    name: 'Technology',
    slug: 'technology',
    description: 'Latest gadgets and electronics',
    icon: '⚡',
    color: '#E8D5C4',
  },
  {
    id: 'fashion',
    name: 'Fashion',
    slug: 'fashion',
    description: 'Premium clothing and accessories',
    icon: '👗',
    color: '#D4B8A0',
  },
  {
    id: 'home',
    name: 'Home & Living',
    slug: 'home',
    description: 'Furniture and home decor',
    icon: '🏠',
    color: '#E8D5C4',
  },
  {
    id: 'wellness',
    name: 'Wellness',
    slug: 'wellness',
    description: 'Health and beauty products',
    icon: '✨',
    color: '#D4B8A0',
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    slug: 'sports',
    description: 'Equipment and gear',
    icon: '⚽',
    color: '#E8D5C4',
  },
]

const generateProductImages = (name: string, count: number = 3) => {
  const baseUrl = 'https://images.unsplash.com/photo-'
  const imageIds = [
    '1505740420928-d3ce0dc54e0a', // Tech product
    '1491553895911-0055eca6402d', // Fashion
    '1556909114-f6e7ad7d3136', // Home
  ]
  return Array.from({ length: count }, (_, i) => `${baseUrl}${imageIds[i % imageIds.length]}?w=800&h=600&fit=crop`)
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Wireless Headphones Pro',
    description: 'Industry-leading noise cancellation with 30-hour battery life. Handcrafted aluminum design with premium materials.',
    price: 349,
    originalPrice: 399,
    category: 'tech',
    image: 'https://images.unsplash.com/photo-1505740420928-d3ce0dc54e0a?w=800&h=600&fit=crop',
    images: generateProductImages('Wireless Headphones'),
    rating: 4.8,
    reviews: 2847,
    affiliate_url: 'https://affiliate.example.com/headphones-pro',
    trending_score: 95,
    tags: ['audio', 'wireless', 'premium', 'noise-cancelling'],
    stock: 156,
    created_at: '2024-01-15',
    is_featured: true,
  },
  {
    id: 'p2',
    name: 'Minimalist Desk Lamp',
    description: 'Architect-inspired desk lamp with adjustable color temperature and smart touch controls.',
    price: 129,
    originalPrice: 159,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=800&h=600&fit=crop',
    images: generateProductImages('Desk Lamp'),
    rating: 4.7,
    reviews: 1243,
    affiliate_url: 'https://affiliate.example.com/desk-lamp',
    trending_score: 87,
    tags: ['lighting', 'design', 'smart', 'work'],
    stock: 234,
    created_at: '2024-01-20',
    is_featured: true,
  },
  {
    id: 'p3',
    name: 'Luxury Watch Collection',
    description: 'Swiss-inspired timepiece with sapphire crystal and genuine leather strap.',
    price: 599,
    originalPrice: 799,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1523170335684-f042070fe1c7?w=800&h=600&fit=crop',
    images: generateProductImages('Watch'),
    rating: 4.9,
    reviews: 3421,
    affiliate_url: 'https://affiliate.example.com/luxury-watch',
    trending_score: 92,
    tags: ['watch', 'luxury', 'fashion', 'accessories'],
    stock: 87,
    created_at: '2024-01-18',
    is_featured: true,
  },
  {
    id: 'p4',
    name: 'Organic Skincare Set',
    description: 'Dermatologist-approved 5-piece skincare collection with plant-based ingredients.',
    price: 89,
    originalPrice: 129,
    category: 'wellness',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&h=600&fit=crop',
    images: generateProductImages('Skincare'),
    rating: 4.6,
    reviews: 2134,
    affiliate_url: 'https://affiliate.example.com/skincare-set',
    trending_score: 88,
    tags: ['skincare', 'organic', 'wellness', 'beauty'],
    stock: 412,
    created_at: '2024-01-22',
    is_featured: false,
  },
  {
    id: 'p5',
    name: 'Professional Camera Backpack',
    description: 'Weather-resistant backpack designed for photographers with 15+ customizable compartments.',
    price: 199,
    originalPrice: 249,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=600&fit=crop',
    images: generateProductImages('Backpack'),
    rating: 4.7,
    reviews: 1567,
    affiliate_url: 'https://affiliate.example.com/camera-backpack',
    trending_score: 82,
    tags: ['camera', 'backpack', 'travel', 'photography'],
    stock: 145,
    created_at: '2024-01-19',
    is_featured: false,
  },
  {
    id: 'p6',
    name: 'Smart Coffee Maker Pro',
    description: 'App-controlled coffee maker with precision temperature control and custom brew profiles.',
    price: 249,
    originalPrice: 329,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=800&h=600&fit=crop',
    images: generateProductImages('Coffee Maker'),
    rating: 4.8,
    reviews: 892,
    affiliate_url: 'https://affiliate.example.com/smart-coffee',
    trending_score: 91,
    tags: ['coffee', 'smart', 'kitchen', 'appliance'],
    stock: 98,
    created_at: '2024-01-21',
    is_featured: true,
  },
  {
    id: 'p7',
    name: 'Ergonomic Office Chair',
    description: '12-hour ergonomic support with lumbar adjustment and memory foam padding.',
    price: 449,
    originalPrice: 599,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop',
    images: generateProductImages('Chair'),
    rating: 4.7,
    reviews: 1834,
    affiliate_url: 'https://affiliate.example.com/office-chair',
    trending_score: 85,
    tags: ['furniture', 'ergonomic', 'office', 'work'],
    stock: 67,
    created_at: '2024-01-17',
    is_featured: false,
  },
  {
    id: 'p8',
    name: 'Premium Running Shoes',
    description: 'Ultra-lightweight with responsive cushioning and breathable mesh upper.',
    price: 179,
    originalPrice: 229,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop',
    images: generateProductImages('Shoes'),
    rating: 4.6,
    reviews: 2456,
    affiliate_url: 'https://affiliate.example.com/running-shoes',
    trending_score: 89,
    tags: ['shoes', 'sports', 'running', 'fitness'],
    stock: 234,
    created_at: '2024-01-16',
    is_featured: true,
  },
  {
    id: 'p9',
    name: 'Portable Power Bank Ultra',
    description: '100W fast charging with 25000mAh capacity. Charges 3 devices simultaneously.',
    price: 79,
    originalPrice: 119,
    category: 'tech',
    image: 'https://images.unsplash.com/photo-1609042238052-d4cfb069fe68?w=800&h=600&fit=crop',
    images: generateProductImages('Power Bank'),
    rating: 4.8,
    reviews: 3234,
    affiliate_url: 'https://affiliate.example.com/power-bank',
    trending_score: 93,
    tags: ['power', 'charging', 'portable', 'tech'],
    stock: 567,
    created_at: '2024-01-14',
    is_featured: true,
  },
  {
    id: 'p10',
    name: 'Silk Pillowcase Set',
    description: 'Pure 22-momme mulberry silk for hair and skin health. Temperature regulating.',
    price: 59,
    originalPrice: 89,
    category: 'wellness',
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=800&h=600&fit=crop',
    images: generateProductImages('Pillowcase'),
    rating: 4.9,
    reviews: 1876,
    affiliate_url: 'https://affiliate.example.com/silk-pillowcase',
    trending_score: 90,
    tags: ['bedding', 'silk', 'wellness', 'sleep'],
    stock: 321,
    created_at: '2024-01-13',
    is_featured: false,
  },
  {
    id: 'p11',
    name: 'Designer Sunglasses',
    description: 'UV protection with polarized lenses and titanium frame. Timeless Italian design.',
    price: 299,
    originalPrice: 399,
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=600&fit=crop',
    images: generateProductImages('Sunglasses'),
    rating: 4.7,
    reviews: 2103,
    affiliate_url: 'https://affiliate.example.com/sunglasses',
    trending_score: 86,
    tags: ['sunglasses', 'fashion', 'accessories', 'uv'],
    stock: 145,
    created_at: '2024-01-12',
    is_featured: true,
  },
  {
    id: 'p12',
    name: 'Yoga Mat Pro',
    description: 'Non-slip natural rubber with alignment markings. 6mm premium cushioning.',
    price: 69,
    originalPrice: 99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=800&h=600&fit=crop',
    images: generateProductImages('Yoga Mat'),
    rating: 4.8,
    reviews: 1654,
    affiliate_url: 'https://affiliate.example.com/yoga-mat',
    trending_score: 81,
    tags: ['yoga', 'fitness', 'wellness', 'sports'],
    stock: 289,
    created_at: '2024-01-11',
    is_featured: false,
  },
]

export const TRENDING_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.trending_score && p.trending_score > 85).sort(
  (a, b) => (b.trending_score || 0) - (a.trending_score || 0)
)

export const FEATURED_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.is_featured)

export interface Review {
  id: string
  product_id: string
  author: string
  rating: number
  comment: string
  date: string
  helpful: number
}

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    product_id: 'p1',
    author: 'Sarah Chen',
    rating: 5,
    comment: 'Absolutely game-changing headphones. The sound quality is exceptional and the noise cancellation is unmatched.',
    date: '2024-01-20',
    helpful: 342,
  },
  {
    id: 'r2',
    product_id: 'p1',
    author: 'Michael Rodriguez',
    rating: 4,
    comment: 'Great product overall, but a bit pricey. Excellent build quality though.',
    date: '2024-01-19',
    helpful: 187,
  },
  {
    id: 'r3',
    product_id: 'p2',
    author: 'Emma Johnson',
    rating: 5,
    comment: 'Perfect for my workspace. Smart features make it incredibly convenient.',
    date: '2024-01-22',
    helpful: 156,
  },
]

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return MOCK_PRODUCTS.filter((p) => p.category === category)
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  return MOCK_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags.some((tag) => tag.includes(lowerQuery))
  )
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const product = getProductById(productId)
  if (!product) return []

  return MOCK_PRODUCTS.filter(
    (p) =>
      p.id !== productId &&
      (p.category === product.category ||
        p.tags.some((tag) => product.tags.includes(tag)))
  ).slice(0, limit)
}

export function getReviewsForProduct(productId: string): Review[] {
  return MOCK_REVIEWS.filter((r) => r.product_id === productId)
}
