'use client'

import { blogPosts } from '@/data/blog'
import { useLanguage } from '@/lib/LanguageContext'
import { useParams, notFound } from 'next/navigation'
import Link from 'next/link'

export default function BlogPost() {
  const { slug } = useParams()
  const { lang } = useLanguage()
  const post = blogPosts.find(p => p.slug === slug)
  
  if (!post) notFound()

  const labels = {
    it: { ready: 'Pronto per la tua avventura?', cta: 'Prenota ora →', back: '← Tutti gli articoli' },
    en: { ready: 'Ready for your adventure?', cta: 'Book now →', back: '← All articles' },
    de: { ready: 'Bereit für dein Abenteuer?', cta: 'Jetzt buchen →', back: '← Alle Artikel' },
  }
  
  const l = labels[lang]

  const waText = lang === 'it' 
    ? 'Ciao Natale, ho letto il blog e vorrei prenotare!'
    : lang === 'de' 
    ? 'Hallo Natale, ich habe den Blog gelesen und möchte buchen!'
    : 'Hi Natale, I read the blog and would like to book!'

  return (
    <main className="pt-20">
      {/* Hero */}
      <div className="h-[50vh] relative overflow-hidden">
        <img
          src={post.image}
          alt={post[lang].title}
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 lg:p-16">
          <p className="font-jost text-[11px] tracking-[0.3em] uppercase text-sky mb-3">
            {post[lang].category}
          </p>
          <h1 className="font-cormorant italic font-light text-[clamp(32px,5vw,60px)] text-white max-w-3xl leading-tight">
            {post[lang].title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-5 py-12 md:py-16 font-jost text-base text-navy/80 leading-relaxed">
        <div 
          className="prose prose-lg max-w-none prose-headings:font-cormorant prose-headings:italic prose-headings:font-light prose-h2:text-[32px] prose-h2:text-navy prose-p:text-navy/80 prose-strong:text-navy"
          dangerouslySetInnerHTML={{ 
            __html: post[lang].content
              .replace(/## (.*)/g, '<h2>$1</h2>')
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/\n\n/g, '</p><p>')
              .replace(/^/, '<p>')
              .replace(/$/, '</p>')
          }}
        />
      </article>

      {/* CTA at bottom */}
      <div className="bg-navy py-12 md:py-16 px-5 text-center">
        <p className="font-cormorant italic font-light text-4xl text-white mb-6">
          {l.ready}
        </p>
        <a
          href={`https://wa.me/393880496719?text=${encodeURIComponent(waText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-sky text-white px-10 py-4 font-jost text-sm tracking-wider uppercase hover:bg-sky-dark transition-colors"
        >
          {l.cta}
        </a>
      </div>

      {/* Back to blog */}
      <div className="py-6 px-5 bg-cool-white">
        <Link 
          href="/blog" 
          className="max-w-3xl mx-auto block font-jost text-sm text-sky hover:border-b border-sky transition-colors w-fit"
        >
          {l.back}
        </Link>
      </div>
    </main>
  )
}
