"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Filter, RotateCcw } from "lucide-react"

interface EarthquakeFiltersProps {
  onFilterChange: (filters: FilterState) => void
}

export interface FilterState {
  search: string
  magnitude: string
  sortBy: string
  sortOrder: "asc" | "desc"
}

export function EarthquakeFilters({ onFilterChange }: EarthquakeFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    magnitude: "all",
    sortBy: "magnitude",
    sortOrder: "desc",
  })

  const handleFilterChange = (key: keyof FilterState, value: string | "asc" | "desc") => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const resetFilters = () => {
    const defaultFilters: FilterState = {
      search: "",
      magnitude: "all",
      sortBy: "magnitude",
      sortOrder: "desc",
    }
    setFilters(defaultFilters)
    onFilterChange(defaultFilters)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          Filter & Pencarian
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Cari Wilayah</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Masukkan nama wilayah..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Magnitudo</label>
            <Select value={filters.magnitude} onValueChange={(value) => handleFilterChange("magnitude", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih magnitudo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Magnitudo</SelectItem>
                <SelectItem value="7+">M ≥ 7.0 (Sangat Kuat)</SelectItem>
                <SelectItem value="6+">M ≥ 6.0 (Kuat)</SelectItem>
                <SelectItem value="5+">M ≥ 5.0 (Sedang)</SelectItem>
                <SelectItem value="4">M &lt; 4.0 (Sangat Ringan)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Urutkan Berdasarkan</label>
            <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange("sortBy", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih urutan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="magnitude">Magnitudo</SelectItem>
                <SelectItem value="time">Waktu Kejadian</SelectItem>
                <SelectItem value="depth">Kedalaman</SelectItem>
                <SelectItem value="region">Wilayah</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Urutan</label>
            <div className="flex gap-2">
              <Select
                value={filters.sortOrder}
                onValueChange={(value: "asc" | "desc") => handleFilterChange("sortOrder", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">Tertinggi ke Terendah</SelectItem>
                  <SelectItem value="asc">Terendah ke Tertinggi</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" onClick={resetFilters} title="Reset Filter">
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
