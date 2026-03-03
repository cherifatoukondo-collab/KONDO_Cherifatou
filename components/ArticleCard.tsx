import Link from "next/link"

interface Article {
  id: string
  title: string
  bookAuthor: string
  writerName: string
  category: string
  image: string
  content: string
}

interface ArticleCardProps {
  article: Article
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className="card bg-base-100 shadow-xl">

      <figure className="bg-base-200 p-4 h-64 flex items-center justify-center">
        <img
          src={article.image}
          alt={article.title}
          className="max-h-full object-contain"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{article.title}</h2>
        <p className="text-sm text-base-content/60">{article.bookAuthor}</p>

        <div className="card-actions justify-between items-center mt-4">

          {/* CATEGORIE CLIQUABLE */}
          <Link href={`/categories/${article.category}`}>
            <span className="badge badge-primary cursor-pointer">
              {article.category}
            </span>
          </Link>

          {/* LIEN VERS DETAIL */}
          <Link
            href={`/article/${article.id}`}
            className="btn btn-sm btn-outline rounded-full"
          >
            Lire
          </Link>

        </div>
      </div>

    </div>
  )
}