import type { Product, BlogArticle } from '../types'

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

export const blogArticles: BlogArticle[] = [
  {
    id: '1',
    title: 'Manfaat Cold-Pressed Juice untuk Kesehatan Jangka Panjang',
    excerpt: 'Temukan mengapa cold-pressed juice menjadi pilihan terbaik untuk gaya hidup sehat dan energik.',
    content: `Cold-pressed juice adalah metode ekstraksi yang menggunakan tekanan mekanis tanpa panas, sehingga menjaga nutrisi alami dari buah dan sayuran.

Manfaat utama cold-pressed juice:
1. Nutrisi lebih lengkap - Tanpa panas yang merusak enzim dan vitamin
2. Penyerapan lebih baik - Nutrisi lebih mudah diserap oleh tubuh
3. Antioksidan tinggi - Melindungi sel dari kerusakan
4. Detoksifikasi alami - Membantu membersihkan organ vital
5. Energi berkelanjutan - Tanpa gula tambahan dan stimulan buatan

Dengan rutin mengonsumsi cold-pressed juice, Anda akan merasakan peningkatan energi, kualitas kulit lebih baik, dan sistem imun yang lebih kuat.`,
    author: 'Dr. Fitri Nutrition',
    category: 'Kesehatan',
    image_url: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=900&q=80',
    published_date: '2025-01-20',
    read_time: 5,
    tags: ['cold-pressed', 'detox', 'nutrisi'],
  },
  {
    id: '2',
    title: 'Cara Memilih Juice yang Tepat Sesuai Kebutuhan Tubuh',
    excerpt: 'Panduan lengkap memilih jenis juice berdasarkan kondisi kesehatan dan tujuan Anda.',
    content: `Setiap jenis juice memiliki manfaat unik yang disesuaikan dengan kebutuhan tubuh Anda.

GREEN JUICE - Untuk Detoksifikasi:
Kaya akan klorofil, enzim, dan mineral. Cocok untuk mereka yang ingin membersihkan tubuh dan meningkatkan energi.

CITRUS JUICE - Untuk Imun:
Tinggi vitamin C, membantu meningkatkan sistem kekebalan tubuh. Ideal untuk musim dingin atau saat sedang sakit.

BERRY JUICE - Untuk Antioksidan:
Penuh dengan antioksidan yang melindungi sel dari kerusakan. Cocok untuk anti-aging dan kesehatan kulit.

TROPICAL JUICE - Untuk Kesegaran:
Mengandung enzim bromelain dan papain yang membantu pencernaan. Menyegarkan dan mudah dicerna.

Konsultasikan dengan ahli gizi untuk menemukan juice yang paling sesuai dengan kondisi kesehatan Anda.`,
    author: 'Nutritionist Maya',
    category: 'Tips Kesehatan',
    image_url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
    published_date: '2025-01-18',
    read_time: 6,
    tags: ['pemilihan', 'juice', 'kesehatan'],
  },
  {
    id: '3',
    title: '5 Alasan Mengapa Detox Juice Penting di Era Modern',
    excerpt: 'Pelajari pentingnya detoksifikasi tubuh dengan juice alami di tengah gaya hidup modern yang penuh polusi.',
    content: `Di era modern ini, tubuh kita terpapar berbagai toksin dari polusi udara, makanan olahan, dan stres. Detox juice menjadi solusi alami untuk membersihkan tubuh.

ALASAN 1 - Mengatasi Polusi Lingkungan:
Antioksidan dalam juice membantu netralkan radikal bebas dari polusi yang kita hirup setiap hari.

ALASAN 2 - Membersihkan Sistem Pencernaan:
Serat alami dan enzim membantu membersihkan usus dan meningkatkan metabolisme.

ALASAN 3 - Meningkatkan Energi:
Nutrisi langsung diserap, memberikan energi instant tanpa crash seperti kopi.

ALASAN 4 - Meningkatkan Kualitas Kulit:
Vitamin dan mineral membantu regenerasi sel kulit dari dalam.

ALASAN 5 - Memperkuat Imun:
Nutrisi lengkap membantu sel imun bekerja optimal melawan infeksi.

Mulai rutin mengonsumsi detox juice dan rasakan perubahan positif dalam tubuh Anda.`,
    author: 'Dr. Fitri Nutrition',
    category: 'Kesehatan',
    image_url: 'https://images.unsplash.com/photo-1464306076886-da185f6a9d12?auto=format&fit=crop&w=900&q=80',
    published_date: '2025-01-15',
    read_time: 4,
    tags: ['detox', 'kesehatan', 'modern'],
  },
  {
    id: '4',
    title: 'Kombinasi Juice Terbaik untuk Pagi yang Energik',
    excerpt: 'Resep kombinasi juice yang sempurna untuk memulai hari Anda dengan penuh energi dan fokus.',
    content: `Memulai hari dengan juice yang tepat dapat meningkatkan produktivitas dan energi sepanjang hari.

KOMBINASI PAGI IDEAL:

Morning Booster:
- Green Detox + Citrus Cleanse
- Memberikan energi dari vitamin C dan membersihkan sistem pencernaan
- Waktu konsumsi: 30 menit setelah bangun, 30 menit sebelum sarapan

Afternoon Refresh:
- Berry Boost + Citrus Cleanse
- Antioksidan tinggi untuk performa sore hari
- Waktu konsumsi: Sore hari (jam 3-4 sore)

Evening Relax:
- Green Detox murni
- Membantu relaksasi dan regenerasi tubuh
- Waktu konsumsi: Malam hari sebelum tidur

TIPS KONSUMSI:
1. Minum dalam kondisi perut kosong untuk penyerapan maksimal
2. Minum perlahan, kunyah agar nutrisi tercampur dengan saliva
3. Hindari camilan berat setelah juice minimal 2 jam
4. Tetap terhidrasi dengan air putih

Konsistensi adalah kunci. Mulai dengan 3 hari dan rasakan perbedaannya!`,
    author: 'Nutritionist Maya',
    category: 'Tips Kesehatan',
    image_url: 'https://images.unsplash.com/photo-1553530666-ba2a8e36cd30?auto=format&fit=crop&w=900&q=80',
    published_date: '2025-01-12',
    read_time: 5,
    tags: ['routine', 'energi', 'pagi'],
  },
  {
    id: '5',
    title: 'Vitamin & Mineral Esensial dalam Setiap Botol Juice',
    excerpt: 'Panduan nutrisi lengkap tentang vitamin dan mineral yang terdapat dalam cold-pressed juice kami.',
    content: `Setiap botol cold-pressed juice kami dirancang untuk memberikan nutrisi maksimal. Mari kita pelajari vitamin dan mineral esensial yang terkandung.

VITAMIN A (Beta-Carotene):
- Sumber: Wortel, bayam, kale
- Manfaat: Kesehatan mata, kulit, dan sistem imun
- Jumlah: 3000-5000 IU per botol

VITAMIN C:
- Sumber: Jeruk, lemon, strawberry
- Manfaat: Antioksidan, meningkatkan imun, produksi kolagen
- Jumlah: 30-50mg per botol

VITAMIN K:
- Sumber: Kale, spinach, broccoli
- Manfaat: Pembekuan darah, kesehatan tulang
- Jumlah: 100-200mcg per botol

MINERAL PENTING:
- Potassium: Regulasi tekanan darah
- Magnesium: Relaksasi otot, kualitas tidur
- Kalsium: Kesehatan tulang
- Besi: Produksi energi

ENZIM ALAMI:
- Bromelain: Membantu pencernaan protein
- Papain: Anti-inflamasi alami
- Lipase: Pencernaan lemak

Nutrisi lengkap dalam satu botol untuk gaya hidup sehat Anda!`,
    author: 'Dr. Fitri Nutrition',
    category: 'Nutrisi',
    image_url: 'https://images.unsplash.com/photo-1611689342806-0863700ce9b9?auto=format&fit=crop&w=900&q=80',
    published_date: '2025-01-10',
    read_time: 7,
    tags: ['vitamin', 'nutrisi', 'mineral'],
  },
  {
    id: '6',
    title: 'Mitos dan Fakta tentang Juice Cleanse',
    excerpt: 'Jelaskan mitos umum tentang juice cleanse dan berikan informasi faktual yang akurat.',
    content: `Banyak mitos beredar tentang juice cleanse. Mari kita bedakan antara mitos dan fakta.

MITOS 1: Juice Cleanse Bisa Mengeluarkan Semua Toksin
FAKTA: Tubuh kita memiliki sistem detoksifikasi alami (hati dan ginjal). Juice hanya mendukung proses ini, bukan menggantikan.

MITOS 2: Semakin Lama Juice Cleanse, Semakin Baik
FAKTA: 3-7 hari sudah cukup. Cleanse terlalu lama bisa menyebabkan kekurangan nutrisi penting.

MITOS 3: Juice Cleanse Bisa Menurunkan Berat Badan Permanen
FAKTA: Penurunan berat saat cleanse sebagian besar adalah air. Untuk hasil permanen perlu perubahan gaya hidup.

MITOS 4: Semua Juice Sama Baiknya
FAKTA: Cold-pressed dan fresh-made jauh lebih baik dari pasteurized atau concentrate.

MITOS 5: Juice Cleanse Aman untuk Semua Orang
FAKTA: Konsultasi dengan dokter jika Anda sedang hamil, menyusui, atau memiliki kondisi kesehatan khusus.

FAKTA PENTING:
- Juice terbaik adalah yang dikonsumsi fresh segera setelah dibuat
- Kombinasi dengan makanan sehat lebih efektif
- Konsistensi jangka panjang lebih baik dari cleanse ekstrem
- Kualitas bahan baku sangat mempengaruhi manfaat

Percayakan kesehatan Anda pada informasi yang tepat!`,
    author: 'Nutritionist Maya',
    category: 'Edukasi',
    image_url: 'https://images.unsplash.com/photo-1552223312-a8e9b579bfeb?auto=format&fit=crop&w=900&q=80',
    published_date: '2025-01-08',
    read_time: 6,
    tags: ['mitos', 'fakta', 'cleanse'],
  },
]

