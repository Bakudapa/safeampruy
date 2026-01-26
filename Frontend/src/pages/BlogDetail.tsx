import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import { blogArticles } from '../data/mockData'

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const article = blogArticles.find((a) => a.id === id)

  if (!article) {
    return (
      <SectionWrapper>
        <div className="py-20 text-center">
          <h1 className="text-3xl font-bold text-brand-primary mb-4">Artikel Tidak Ditemukan</h1>
          <p className="text-slate-600 mb-8">Maaf, artikel yang Anda cari tidak tersedia.</p>
          <Link
            to="/blog"
            className="inline-block bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary/90 transition-colors"
          >
            Kembali ke Blog
          </Link>
        </div>
      </SectionWrapper>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const relatedArticles = blogArticles
    .filter((a) => a.id !== id && a.category === article.category)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7fff3] via-white to-[#f7fff3]">
      <SectionWrapper>
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-8 pb-4"
        >
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center gap-2 text-brand-primary font-semibold hover:gap-3 transition-all"
          >
            <span>←</span>
            Kembali ke Blog
          </button>
        </motion.div>

        {/* Article Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="py-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="rounded-full bg-brand-primary px-4 py-1 text-sm font-semibold text-white">
              {article.category}
            </span>
            <span className="text-slate-600">{article.read_time} min read</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between py-6 border-t border-b border-slate-200">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center">
                <span className="text-brand-primary font-bold text-lg">
                  {article.author.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold text-brand-dark">{article.author}</p>
                <p className="text-sm text-slate-600">{formatDate(article.published_date)}</p>
              </div>
            </div>
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="py-8"
        >
          <img
            src={article.image_url}
            alt={article.title}
            className="w-full h-96 object-cover rounded-2xl shadow-xl"
          />
        </motion.div>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="py-12 prose prose-lg max-w-none"
        >
          <div className="text-lg text-slate-700 leading-relaxed space-y-6">
            {article.content.split('\n\n').map((paragraph, index) => (
              <div key={index}>
                {paragraph.split('\n').map((line, lineIndex) => (
                  <p key={lineIndex} className="text-slate-700">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="py-12 border-t border-slate-200 mt-12"
          >
            <h2 className="text-3xl font-bold text-brand-dark mb-8">Artikel Terkait</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <Link
                  key={relatedArticle.id}
                  to={`/blog/${relatedArticle.id}`}
                  className="group overflow-hidden rounded-xl bg-white shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-40 overflow-hidden bg-gray-200">
                    <img
                      src={relatedArticle.image_url}
                      alt={relatedArticle.title}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-brand-dark group-hover:text-brand-primary line-clamp-2 transition-colors">
                      {relatedArticle.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2">
                      {formatDate(relatedArticle.published_date)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="py-12 mt-12 bg-gradient-to-r from-brand-primary/10 to-brand-primary/5 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-brand-dark mb-4">
            Siap Mulai Gaya Hidup Sehat?
          </h3>
          <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
            Aplikasikan pengetahuan dari artikel ini dengan mencoba cold-pressed juice kami yang dibuat dari bahan organik pilihan.
          </p>
          <Link
            to="/menu"
            className="inline-block bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary/90 transition-all duration-300 hover:shadow-lg"
          >
            Lihat Menu Juice Kami
          </Link>
        </motion.div>
      </SectionWrapper>
    </div>
  )
}

export default BlogDetail
