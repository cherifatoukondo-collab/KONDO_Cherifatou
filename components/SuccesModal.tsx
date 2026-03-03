"use client"

import { useEffect } from "react"

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  message?: string
  autoClose?: boolean
}

export default function SuccessModal({
  isOpen,
  onClose,
  title = "Succès 🎉",
  message = "Opération effectuée avec succès.",
  autoClose = true,
}: SuccessModalProps) {

  // Fermeture automatique optionnelle
  useEffect(() => {
    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        onClose()
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [isOpen, autoClose, onClose])

  if (!isOpen) return null

  return (
    <div className="modal modal-open">
      <div className="modal-box rounded-3xl p-10 text-center shadow-2xl">

        {/* Icône animée */}
        <div className="text-6xl mb-6 animate-bounce">
          ✨
        </div>

        <h3 className="font-bold text-2xl mb-4">
          {title}
        </h3>

        <p className="text-base-content/70 mb-8">
          {message}
        </p>

        <div className="modal-action justify-center">
          <button
            className="btn btn-primary rounded-full px-8"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>

      </div>

      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  )
}