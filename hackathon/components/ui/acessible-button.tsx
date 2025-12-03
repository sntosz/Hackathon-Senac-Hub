"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AccessibleButtonProps {
  icon: ReactNode
  title: string
  description: string
  onClick: () => void
  variant?: "primary" | "accent" | "secondary"
}

export function AccessibleButton({ icon, title, description, onClick, variant = "primary" }: AccessibleButtonProps) {
  const variantStyles = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary",
    accent: "bg-accent text-accent-foreground hover:bg-accent/90 focus:ring-accent",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-secondary",
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-6 p-6 md:p-8 rounded-2xl transition-all duration-200",
        "focus:ring-4 focus:ring-offset-4 focus:ring-offset-background",
        "active:scale-[0.98] min-h-[120px] cursor-pointer",
        variantStyles[variant],
      )}
      aria-label={`${title}. ${description}`}
    >
      <div className="flex-shrink-0" aria-hidden="true">
        {icon}
      </div>
      <div className="flex flex-col items-start text-left">
        <span className="text-2xl md:text-3xl font-bold">{title}</span>
        <span className="text-lg md:text-xl opacity-90 mt-1">{description}</span>
      </div>
    </button>
  )
}
