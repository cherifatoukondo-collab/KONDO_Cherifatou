"use client"

import { articles } from "@/data/articles"
import ArticleCard from "@/components/ArticleCard"

export default function ArticlesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-10">

      <h1 className="text-4xl font-bold text-center">
        Tous les articles 📚
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {articles.map(article => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

    </div>
  )
}