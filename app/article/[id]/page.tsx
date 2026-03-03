"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { articles } from "@/data/articles"
import HeroSection from "@/components/HeroSection"
import CommentSection from "@/components/CommentSection"
import Image from "next/image"
import BackButton from "@/components/BackButton"

export default function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState<any>(null)

  useEffect(() => {
    const foundArticle = articles.find(a => a.id === id) // ids en string
    setArticle(foundArticle)
  }, [id])

  if (!article)
    return (
      <div className="text-center py-20 text-xl">
        Article non trouvé
      </div>
    )

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">

      {/* BOUTON RETOUR */}
      <BackButton label="Retour aux articles" />

      {/* HERO */}
      <HeroSection
        title={article.title}
        subtitle={`Par ${article.writerName}`}
        center={false}
      />

      {/* IMAGE CADRÉE */}
      <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-lg">
        <Image
          src={article.image}
          alt={article.title}
          fill
          style={{ objectFit: "cover" }}
          className="rounded-xl"
          sizes="(max-width: 768px) 100vw, 900px"
        />
      </div>

      {/* CATEGORY */}
      <span className="badge badge-primary badge-outline">
        {article.category}
      </span>

      {/* CONTENT */}
      <div className="prose max-w-none">
        <p>{article.content}</p>
      </div>

      {/* COMMENTAIRES */}
      <CommentSection />
    </div>
  )
}