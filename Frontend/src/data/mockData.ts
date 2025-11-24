import type { Product } from '../types'

export const mockProducts: Product[] = [
  {
    id: 'detox-glow',
    name: 'Detox Glow',
    description: 'Perpaduan kale, lemon, dan apel hijau untuk bantu detoks pagi hari.',
    price: 48000,
    category: 'Detox',
    image: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=900&q=80',
    tags: ['Kale', 'Lemon', 'Apel Hijau'],
    nutrients: ['Vit C', 'Chlorophyll', 'Fiber'],
    isBestSeller: true,
  },
  {
    id: 'tropical-shield',
    name: 'Tropical Shield',
    description: 'Jeruk bali, nanas, kunyit, dan jahe untuk daya tahan tubuh.',
    price: 52000,
    category: 'Immunity',
    image: 'https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=900&q=80',
    tags: ['Jeruk Bali', 'Nanas', 'Kunyit'],
    nutrients: ['Vit C', 'Curcumin'],
    isBestSeller: true,
  },
  {
    id: 'berry-charge',
    name: 'Berry Charge',
    description: 'Blueberry, strawberry, bit, dan chia seed untuk energi tahan lama.',
    price: 56000,
    category: 'Energy',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
    tags: ['Berry', 'Bit', 'Chia'],
    nutrients: ['Antioxidant', 'Iron'],
    isBestSeller: true,
  },
  {
    id: 'citrus-refresh',
    name: 'Citrus Refresh',
    description: 'Kombinasi jeruk sunkist, grapefruit, dan mint untuk mood booster.',
    price: 45000,
    category: 'Hydration',
    image: 'https://images.unsplash.com/photo-1464306076886-da185f6a9d12?auto=format&fit=crop&w=900&q=80',
    tags: ['Jeruk', 'Mint'],
    nutrients: ['Vit C'],
  },
  {
    id: 'green-balance',
    name: 'Green Balance',
    description: 'Mentimun, seledri, bayam, apel, dan perasan jeruk nipis.',
    price: 50000,
    category: 'Daily Greens',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
    tags: ['Mentimun', 'Seledri', 'Bayam'],
    nutrients: ['Electrolyte', 'Fiber'],
  },
  {
    id: 'sunrise-carrot',
    name: 'Sunrise Carrot',
    description: 'Wortel manis, jeruk, apel, dan kunyit untuk kulit sehat bercahaya.',
    price: 47000,
    category: 'Skin',
    image: 'https://images.unsplash.com/photo-1456418047667-56bcd35b1a88?auto=format&fit=crop&w=900&q=80',
    tags: ['Wortel', 'Kunyit'],
    nutrients: ['Beta Carotene'],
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

