"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, User, ExternalLink, Eye } from "lucide-react"

export interface NewsArticle {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  publishedAt: string
  readTime: string
  imageUrl: string
  tags: string[]
  isBreaking?: boolean
}

interface NewsCardProps {
  article: NewsArticle
  onReadMore: (article: NewsArticle) => void
}

export function NewsCard({ article, onReadMore }: NewsCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "breaking":
        return "bg-destructive text-destructive-foreground"
      case "education":
        return "bg-chart-3 text-white"
      case "safety":
        return "bg-chart-1 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "breaking":
        return "Breaking News"
      case "education":
        return "Edukasi"
      case "safety":
        return "Keselamatan"
      default:
        return "Berita"
    }
  }

  return (
    <Card className="hover:shadow-lg transition-all duration-200 group">
      <div className="relative">
        <img
          src={article.imageUrl || "/placeholder.svg"}
          alt={article.title}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        {article.isBreaking && (
          <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground animate-pulse">
            BREAKING
          </Badge>
        )}
        <Badge className={`absolute top-3 right-3 ${getCategoryColor(article.category)}`}>
          {getCategoryLabel(article.category)}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <h3 className="text-lg font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
          {article.title}
        </h3>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{article.excerpt}</p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{article.publishedAt}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            <span>{article.readTime}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {article.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <Button onClick={() => onReadMore(article)} className="w-full bg-primary hover:bg-primary/90">
          Baca Selengkapnya
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}
