"use client"

import Link from "next/link"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const categories = [
  "Roman",
  "Classique",
  "Développement personnel",
  "Littérature africaine",
  "Fantasy",
  "Poésie",
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-base-100 shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-base-300">
          <h2 className="text-lg font-semibold">Catégories</h2>
          <button
            onClick={onClose}
            className="btn btn-sm btn-circle btn-ghost"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/category/${encodeURIComponent(cat)}`}
              className="flex justify-between items-center w-full p-3 rounded-lg hover:bg-base-200 transition"
              onClick={onClose} // ferme la sidebar après clic
            >
              <span>{cat}</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}