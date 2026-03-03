"use client"

import HeroSection from "@/components/HeroSection"

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-16">

      {/* HERO */}
      <HeroSection
        title="À propos de Lectura 📖"
        subtitle="Découvrez notre passion pour la lecture, les critiques et les recommandations littéraires. Nous partageons des avis détaillés et des analyses pour tous les amoureux des livres."
        center={true}
      />

      {/* DESCRIPTION */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold">Notre mission</h2>
        <p className="text-lg leading-relaxed">
          Lectura a été créé pour offrir une plateforme où les passionnés de lecture peuvent découvrir des ouvrages variés et approfondir leur compréhension de la littérature. 
          Notre objectif est de rendre la lecture accessible et enrichissante pour tous, en proposant des critiques honnêtes et des recommandations soigneusement sélectionnées.
        </p>

        <h2 className="text-3xl font-bold">Nos valeurs</h2>
        <div className="flex flex-wrap gap-4 mt-4">
          <span className="badge badge-primary">Passion</span>
          <span className="badge badge-secondary">Qualité</span>
          <span className="badge badge-accent">Partage</span>
          <span className="badge badge-info">Diversité</span>
          <span className="badge badge-success">Éducation</span>
        </div>

        <h2 className="text-3xl font-bold">Notre équipe</h2>
        <p className="text-lg leading-relaxed">
          Notre équipe est composée de lecteurs et critiques littéraires passionnés, toujours à la recherche de nouvelles découvertes pour inspirer nos lecteurs. 
          Nous croyons que chaque livre a une histoire à raconter et nous nous efforçons de la partager avec vous de manière engageante et claire.
        </p>
      </section>

      {/* CONTACT (optionnel) */}
      <section className="space-y-4">
        <h2 className="text-3xl font-bold">Nous contacter</h2>
        <p className="text-lg leading-relaxed">
          Pour toute question, suggestion ou partenariat, n’hésitez pas à nous écrire : 
          <a href="mailto:contact@lectura.com" className="text-primary underline ml-1">contact@lectura.com</a>
        </p>
      </section>

    </div>
  )
}