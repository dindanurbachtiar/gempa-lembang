"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, BarChart3, Newspaper, Map, BookOpen } from "lucide-react"

interface NavigationProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function Navigation({ activeSection, onSectionChange }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "earthquake", label: "Info Sesar", icon: BarChart3 },
    { id: "education", label: "Edukasi", icon: BookOpen },
    { id: "news", label: "Berita", icon: Newspaper },
    { id: "map", label: "Peta Dampak", icon: Map },
  ]

  const NavItems = () => (
    <>
      {menuItems.map((item) => {
        const Icon = item.icon
        return (
          <Button
            key={item.id}
            variant={activeSection === item.id ? "default" : "ghost"}
            className={`justify-start gap-2 ${
              activeSection === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => {
              onSectionChange(item.id)
              setIsOpen(false)
            }}
          >
            <Icon className="w-4 h-4" />
            {item.label}
          </Button>
        )
      })}
    </>
  )

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-2">
        <NavItems />
      </nav>

      {/* Mobile Navigation */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="ghost" size="icon">
            <Menu className="w-5 h-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64">
          <div className="flex flex-col gap-2 mt-6">
            <NavItems />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
