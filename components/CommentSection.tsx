"use client"

import { useState } from "react"
import SuccessModal from "./SuccesModal"

interface Comment {
  name: string
  text: string
}

export default function CommentSection() {
  const [name, setName] = useState("")
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState<Comment[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !comment.trim()) return

    const newComment = {
      name,
      text: comment,
    }

    setComments([...comments, newComment])

    setName("")
    setComment("")
    setIsModalOpen(true)
  }

  return (
    <div className="mt-16">

      <h3 className="text-2xl font-bold mb-8">
        Commentaires
      </h3>

      {/* FORMULAIRE */}
      <form onSubmit={handleSubmit} className="space-y-6 mb-10">

        <div className="form-control space-y-2">
          <label className="font-semibold">
            Votre nom
          </label>
          <input
            type="text"
            className="input input-bordered h-11"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Aïcha"
          />
        </div>

        <div className="form-control space-y-2">
          <label className="font-semibold">
            Votre commentaire
          </label>
          <textarea
            className="textarea textarea-bordered h-28"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Votre avis sur ce livre..."
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary rounded-full px-8"
        >
          Envoyer
        </button>

      </form>

      {/* LISTE DES COMMENTAIRES */}
      <div className="space-y-4">

        {comments.length === 0 && (
          <p className="text-base-content/50">
            Aucun commentaire pour le moment.
          </p>
        )}

        {comments.map((c, index) => (
          <div
            key={index}
            className="card bg-base-200 p-5 rounded-xl shadow-sm"
          >
            <p className="font-semibold">
              {c.name}
            </p>

            <p className="text-base-content/70 mt-2">
              {c.text}
            </p>
          </div>
        ))}

      </div>

      {/* SUCCESS MODAL */}
      <SuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Commentaire ajouté 🎉"
        message="Votre commentaire a bien été publié."
      />

    </div>
  )
}