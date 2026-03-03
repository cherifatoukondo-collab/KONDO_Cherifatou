import HeroSection from "@/components/HeroSection"
import ArticleForm from "@/components/ArticleForm"
import BackButton from "@/components/BackButton"
export default function CreatePage() {
  return (


    <div className="max-w-3xl mx-auto px-6 py-10 space-y-10">
        <BackButton label="Retour à l'accueil" />


      {/* HERO */}
      <HeroSection
        title="Créer un nouvel article ✍️"
        subtitle="Partagez votre critique littéraire avec la communauté."
        center={false}
      />

      {/* FORMULAIRE */}
      <ArticleForm />

    </div>
  )
}