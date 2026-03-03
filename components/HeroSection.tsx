"use client"

interface HeroSectionProps {
  title: string
  subtitle?: string
  buttonText?: string
  buttonLink?: string
  center?: boolean
}

export default function HeroSection({
  title,
  subtitle,
  buttonText,
  buttonLink,
  center = true,
}: HeroSectionProps) {
  return (
    <div className={`relative py-20 px-6 ${center ? "text-center" : "text-left"}`}>

      {/* TITRE */}
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-black">
        {title}
      </h1>

      {/* SOUS-TITRE */}
      {subtitle && (
        <p className="text-lg md:text-xl mb-8 text-gray-700">
          {subtitle}
        </p>
      )}

      {/* BOUTON */}
      {buttonText && buttonLink && (
        <a
          href={buttonLink}
          className="inline-block btn btn-primary btn-lg transition-transform transform hover:scale-105 hover:shadow-xl"
        >
          {buttonText}
        </a>
      )}
    </div>
  )
}