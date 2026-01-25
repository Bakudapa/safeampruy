import type { Product } from '../types'

export const mockProducts: Product[] = [
  {
    id: 'f56e488e-5383-4c91-988e-f390780da709',
    name: 'Green Detox',
    description: 'Cold-pressed kale, spinach, green apple, cucumber, lemon. Fresh & detox.',
    price_full: 65000,
    price_mix: 50000,
    category: 'Detox',
    image_url: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=900&q=80',
    ingredients: ['kale', 'spinach', 'green apple', 'cucumber', 'lemon'],
    benefits: 'Detox, rich in vitamins and minerals',
    is_available: true,
    isBestSeller: true,
  },
  {
    id: '6b725739-f24f-432f-b5a7-6cdab958c3bd',
    name: 'Berry Boost',
    description: 'Blend of strawberry, blueberry, raspberry, apple. Antioxidant-rich.',
    price_full: 68000,
    price_mix: 52000,
    category: 'Berry',
    image_url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
    ingredients: ['strawberry', 'blueberry', 'raspberry', 'apple'],
    benefits: 'High in antioxidants and fiber',
    is_available: true,
    isBestSeller: true,
  },
  {
    id: '21d9922f-5eee-414e-919a-f00307a16d91',
    name: 'Citrus Cleanse',
    description: 'Orange, grapefruit, lemon, ginger. Refreshing vitamin C boost.',
    price_full: 60000,
    price_mix: 47000,
    category: 'Citrus',
    image_url: 'https://images.unsplash.com/photo-1464306076886-da185f6a9d12?auto=format&fit=crop&w=900&q=80',
    ingredients: ['orange', 'grapefruit', 'lemon', 'ginger'],
    benefits: 'Vitamin C boost and digestion aid',
    is_available: true,
    isBestSeller: true,
  },
]

export const testimonials = [
  {
    name: 'Nadia Rahma',
    role: 'Creative Director',
    quote:
      'Safea jadi ritual pagi aku. Rasanya fresh tapi tetap ringan, dan aku suka karena bisa pesan langganan mingguan.',
    avatar: 'https://i.pravatar.cc/150?img=47',
  },
  {
    name: 'Yoga Pratama',
    role: 'Cyclist & Coach',
    quote:
      'Cold-pressed tanpa gula tambahan itu penting buat recovery. Favoritku Tropical Shield karena boost imun banget.',
    avatar: 'https://i.pravatar.cc/150?img=65',
  },
  {
    name: 'Mita Anindya',
    role: 'Nutrition Enthusiast',
    quote: 'Packaging cantik, rasa seimbang, dan pengiriman selalu tepat waktu. Highly recommended!',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
]

export const features = [
  {
    title: '100% Cold-Pressed',
    description: 'Teknologi tekan dingin menjaga nutrisi maksimal tanpa panas.',
  },
  {
    title: 'Tanpa Gula Tambahan',
    description: 'Manis alami dari buah terbaik, tanpa sirup atau pemanis buatan.',
  },
  {
    title: 'Bahan Organik',
    description: 'Sayur & buah lokal terkurasi dari petani mitra organik.',
  },
]

