"use client"
import { useRouter } from "next/navigation"

interface BackButtonProps {
  label?: string
}

export default function BackButton({ label = "Retour" }: BackButtonProps) {
  const router = useRouter()
  return (
    <button
      onClick={() => router.back()}
      className="btn btn-outline btn-primary rounded-full px-6 py-2 mb-6 flex items-center gap-2"
    >
      ← {label}
    </button>
  )
}