import { articles } from "@/data/articles"

export default function CategoryPage({
  params,
}: {
  params: { name: string }
}) {
  const categoryName = decodeURIComponent(params.name)

  const filtered = articles.filter(
    (article) => article.category === categoryName
  )

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
      <h1 className="text-3xl font-bold">
        Catégorie : {categoryName}
      </h1>

      {filtered.length === 0 ? (
        <p>Aucun article trouvé</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((article) => (
            <div key={article.id}>{article.title}</div>
          ))}
        </div>
      )}
    </div>
  )
}