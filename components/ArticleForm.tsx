"use client"

import { useState } from "react"
import SuccessModal from "../components/SuccesModal"

export default function ArticleForm() {
  const [formData, setFormData] = useState({
    title: "",
    bookAuthor: "",
    writerName: "",
    category: "",
    content: "",
  })

  const [errors, setErrors] = useState<string[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors = []

    if (!formData.title.trim()) newErrors.push("Le titre est requis")
    if (!formData.bookAuthor.trim()) newErrors.push("L'auteur du livre est requis")
    if (!formData.writerName.trim()) newErrors.push("Votre nom est requis")
    if (!formData.category) newErrors.push("La catégorie est requise")
    if (!formData.content.trim()) newErrors.push("Le contenu est requis")

    if (newErrors.length > 0) {
      setErrors(newErrors)
      return
    }

    setErrors([])
    setIsModalOpen(true)

    setFormData({
      title: "",
      bookAuthor: "",
      writerName: "",
      category: "",
      content: "",
    })
  }

  return (
    <>
      <div className="card bg-base-100 shadow-xl p-10 rounded-3xl max-w-3xl mx-auto">

        <h2 className="text-3xl font-bold mb-8 text-center">
          Créer un nouvel article
        </h2>

        {/* ALERT ERREURS */}
        {errors.length > 0 && (
          <div className="alert alert-error mb-8">
            <ul className="list-disc ml-5 text-sm">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* TITRE */}
          <div className="form-control space-y-3">
            <label className="font-semibold text-base">
              Titre de l’article
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input input-bordered h-12 focus:input-primary transition"
              placeholder="Ex: Une lecture inspirante..."
            />
          </div>

          {/* AUTEUR DU LIVRE */}
          <div className="form-control space-y-3">
            <label className="font-semibold text-base">
              Auteur du livre
            </label>
            <input
              type="text"
              name="bookAuthor"
              value={formData.bookAuthor}
              onChange={handleChange}
              className="input input-bordered h-12 focus:input-primary transition"
              placeholder="Ex: Chimamanda Ngozi Adichie"
            />
          </div>

          {/* NOM DU REDACTEUR */}
          <div className="form-control space-y-3">
            <label className="font-semibold text-base">
              Votre nom
            </label>
            <input
              type="text"
              name="writerName"
              value={formData.writerName}
              onChange={handleChange}
              className="input input-bordered h-12 focus:input-primary transition"
              placeholder="Ex: Cherifatou"
            />
          </div>

          {/* CATEGORIE */}
          <div className="form-control space-y-3">
            <label className="font-semibold text-base">
              Catégorie
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="select select-bordered h-12 focus:select-primary transition"
            >
              <option value="">Choisir une catégorie</option>
              <option>Roman</option>
              <option>Classique</option>
              <option>Développement personnel</option>
              <option>Littérature africaine</option>
              <option>Fantasy</option>
              <option>Poésie</option>
            </select>
          </div>

          {/* CONTENU */}
          <div className="form-control space-y-3">
            <label className="font-semibold text-base">
              Contenu
            </label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              className="textarea textarea-bordered h-44 focus:textarea-primary transition"
              placeholder="Écrivez votre critique ici..."
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full rounded-full text-base h-12 mt-4"
          >
            Publier l’article
          </button>

        </form>
      </div>

      {/* MODAL */}
      <SuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}