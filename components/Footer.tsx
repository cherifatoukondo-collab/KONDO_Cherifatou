import Link from "next/link"
import { BookOpen, Github, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-base-200 border-t border-base-300 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 text-xl font-bold">
            <BookOpen className="w-6 h-6 text-primary" />
            <span>Lectura</span>
          </div>

          <p className="mt-4 text-sm text-base-content/70">
            Un blog moderne dédié aux passionnés de lecture,
            critiques littéraires et découvertes inspirantes.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2 text-base-content/70">
            <li>
              <Link href="/" className="hover:text-primary transition">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/create" className="hover:text-primary transition">
                Créer un article
              </Link>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-4">Réseaux</h3>
          <div className="flex gap-4">
            <button className="btn btn-circle btn-ghost">
              <Twitter className="w-5 h-5" />
            </button>
            <button className="btn btn-circle btn-ghost">
              <Instagram className="w-5 h-5" />
            </button>
            <button className="btn btn-circle btn-ghost">
              <Github className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>

      <div className="text-center py-6 border-t border-base-300 text-sm text-base-content/60">
        © {new Date().getFullYear()} Lectura — Tous droits réservés
      </div>
    </footer>
  )
}