"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, User, Share2, BookmarkPlus } from "lucide-react"
import type { NewsArticle } from "./news-card"

interface NewsDetailModalProps {
  article: NewsArticle | null
  isOpen: boolean
  onClose: () => void
}

export function NewsDetailModal({ article, isOpen, onClose }: NewsDetailModalProps) {
  if (!article) return null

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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge className={getCategoryColor(article.category)}>{getCategoryLabel(article.category)}</Badge>
              {article.isBreaking && (
                <Badge className="bg-destructive text-destructive-foreground animate-pulse">BREAKING</Badge>
              )}
            </div>

            <DialogTitle className="text-2xl font-bold text-foreground leading-tight">{article.title}</DialogTitle>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{article.publishedAt}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <BookmarkPlus className="w-4 h-4 mr-2" />
                  Simpan
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Bagikan
                </Button>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <img
            src={article.imageUrl || "/placeholder.svg"}
            alt={article.title}
            className="w-full h-64 object-cover rounded-lg"
          />

          <div className="prose prose-gray max-w-none">
            <div className="text-lg text-muted-foreground leading-relaxed mb-6">{article.excerpt}</div>

            <div className="text-foreground leading-relaxed whitespace-pre-line">{article.content}</div>
          </div>

          <div className="border-t pt-4">
            <h4 className="text-sm font-medium text-foreground mb-2">Tags:</h4>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
