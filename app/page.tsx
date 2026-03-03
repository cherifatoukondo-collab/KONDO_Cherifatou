import Image from "next/image"
import Link from "next/link"
import { articles } from "@/data/articles"
import ArticleCard from "@/components/ArticleCard"

export default function Home() {
  const recent = articles.slice(0, 6)

  return (
    <div>

      {/* HERO SECTION AVEC BACKGROUND */}
      <div className="relative h-[80vh] flex items-center justify-center text-center">

        <Image
          src="/images/bibliothèque.jpg"
          alt="Bibliothèque"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Contenu Hero */}
        <div className="relative z-10 text-white px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Bienvenue sur Lectura 
          </h1>

          <p className="text-lg md:text-xl mb-8">
            Découvrez des critiques littéraires et explorez 
            de nouveaux univers à travers nos articles.
          </p>

          <Link href="/articles" className="btn btn-primary btn-lg">
            Voir tous les articles
          </Link>
        </div>
      </div>

      {/* SECTION ARTICLES (en dessous) */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold mb-10 text-center">
          Articles récents
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {recent.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>

      </section>

    </div>
  )
}