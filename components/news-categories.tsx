"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, BookOpen, Shield, TrendingUp } from "lucide-react"

interface NewsCategoriesProps {
  activeCategory: string
  onCategoryChange: (category: string) => void
}

export function NewsCategories({ activeCategory, onCategoryChange }: NewsCategoriesProps) {
  const categories = [
    { id: "all", label: "Semua Berita", icon: TrendingUp, count: 12 },
    { id: "breaking", label: "Breaking News", icon: AlertTriangle, count: 3 },
    { id: "education", label: "Edukasi", icon: BookOpen, count: 5 },
    { id: "safety", label: "Keselamatan", icon: Shield, count: 4 },
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const Icon = category.icon
        const isActive = activeCategory === category.id

        return (
          <Button
            key={category.id}
            variant={isActive ? "default" : "outline"}
            className={`gap-2 ${
              isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => onCategoryChange(category.id)}
          >
            <Icon className="w-4 h-4" />
            {category.label}
            <Badge variant={isActive ? "secondary" : "outline"} className="ml-1 text-xs">
              {category.count}
            </Badge>
          </Button>
        )
      })}
    </div>
  )
}
