'use client'

import { blogPosts } from '@/data/blog'
import { useLanguage } from '@/lib/LanguageContext'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function BlogPage() {
  const { lang } = useLanguage()

  const labels = {
    it: { title: "Blog", subtitle: "Storie, guide e consigli per esplorare la Sardegna", read: "Leggi →" },
    en: { title: "Blog", subtitle: "Stories, guides and tips to explore Sardinia", read: "Read →" },
    de: { title: "Blog", subtitle: "Geschichten, Guides und Tipps zur Erkundung Sardiniens", read: "Lesen →" },
  }

  const l = labels[lang]

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-navy py-16 md:py-20 px-5 text-center">
        <p className="font-jost text-[11px] tracking-[0.3em] uppercase text-sky mb-4">
          CANNIGIONEXPERIENCE
        </p>
        <h1 className="font-cormorant italic font-light text-[clamp(48px,6vw,72px)] text-white mb-4">
          {l.title}
        </h1>
        <p className="font-jost text-base text-white/55">
          {l.subtitle}
        </p>
      </section>

      {/* Posts grid */}
      <section className="bg-cool-white py-16 md:py-20 px-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`} className="group">
                <div className="bg-white border border-navy/5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  {/* Image */}
                  <div className="h-[220px] overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post[lang].title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="font-jost text-[10px] tracking-[0.25em] uppercase text-sky mb-2">
                      {post[lang].category}
                    </p>
                    <h2 className="font-cormorant italic font-normal text-[22px] text-navy leading-tight mb-3">
                      {post[lang].title}
                    </h2>
                    <p className="font-jost text-sm text-navy/55 leading-relaxed mb-4 line-clamp-3">
                      {post[lang].excerpt}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="font-jost text-[11px] text-navy/35">
                        {post.readTime} min · {new Date(post.date).toLocaleDateString(
                          lang === 'it' ? 'it-IT' : lang === 'de' ? 'de-DE' : 'en-GB',
                          { day: 'numeric', month: 'long', year: 'numeric' }
                        )}
                      </span>
                      <span className="font-jost text-xs text-sky border-b border-sky pb-0.5">
                        {l.read}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  )
}
