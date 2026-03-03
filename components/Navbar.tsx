"use client"

import { useState } from "react"
import Link from "next/link"
import { BookOpen, Menu } from "lucide-react"
import Sidebar from "./Sidebar"

export default function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <>
      <div className="navbar bg-base-100/80 backdrop-blur-md border-b border-base-300 sticky top-0 z-50 px-6">

        {/* Logo */}
        <div className="flex-1">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <BookOpen className="w-6 h-6 text-primary" />
            Lectura
          </Link>
        </div>

        {/* Liens desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="hover:text-primary transition">
            Accueil
          </Link>
          <Link href="/create" className="hover:text-primary transition">
            Créer
          </Link>
          <Link href="/about" className="hover:text-primary transition">
            À propos
          </Link>

          {/* Bouton catégories */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="btn btn-primary btn-sm rounded-full"
          >
            Catégories
          </button>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="btn btn-circle btn-ghost"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sidebar Drawer */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </>
  )
}