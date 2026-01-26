import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import { blogArticles } from '../data/mockData'
import type { BlogArticle } from '../types'

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const categories = ['All', ...new Set(blogArticles.map((article) => article.category))]

  const filteredArticles =
    selectedCategory === 'All'
      ? blogArticles
      : blogArticles.filter((article) => article.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7fff3] via-white to-[#f7fff3]">
      <SectionWrapper>
        {/* Hero Section */}
        <motion.div
          className="py-12 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-brand-primary md:text-5xl">
            Artikel Kesehatan & Nutrisi
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Panduan lengkap tentang manfaat juice, nutrisi, dan gaya hidup sehat
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-brand-primary text-white shadow-lg scale-105'
                  : 'bg-white text-brand-primary border-2 border-brand-primary hover:bg-brand-primary/5'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} itemVariants={itemVariants} />
          ))}
        </motion.div>

        {filteredArticles.length === 0 && (
          <motion.div
            className="py-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-lg text-slate-500">Tidak ada artikel di kategori ini</p>
          </motion.div>
        )}
      </SectionWrapper>
    </div>
  )
}

const ArticleCard = ({
  article,
  itemVariants,
}: {
  article: BlogArticle
  itemVariants: any
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <motion.div
      variants={itemVariants}
      className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={article.image_url}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className="absolute right-4 top-4 rounded-full bg-brand-primary px-3 py-1 text-xs font-semibold text-white">
          {article.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>{formatDate(article.published_date)}</span>
          <span>{article.read_time} min read</span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-brand-dark line-clamp-2 group-hover:text-brand-primary transition-colors">
          {article.title}
        </h3>

        <p className="mt-3 text-slate-600 line-clamp-3">{article.excerpt}</p>

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.slice(0, 2).map((tag, index) => (
              <span key={index} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600">{article.author}</span>
          <Link
            to={`/blog/${article.id}`}
            className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:gap-3 transition-all"
          >
            Baca Selengkapnya
            <span>→</span>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default Blog
