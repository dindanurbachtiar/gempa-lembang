"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { MapPin, Clock, Layers, Eye, TrendingUp, TrendingDown } from "lucide-react"
import type { FilterState } from "./earthquake-filters"

interface EarthquakeData {
  Tanggal: string
  Jam: string
  DateTime: string
  Coordinates: string
  Lintang: string
  Bujur: string
  Magnitude: string
  Kedalaman: string
  Wilayah: string
  Potensi: string
}

interface EarthquakeTableProps {
  earthquakes: EarthquakeData[]
  filters: FilterState
}

export function EarthquakeTable({ earthquakes, filters }: EarthquakeTableProps) {
  const [selectedEarthquake, setSelectedEarthquake] = useState<EarthquakeData | null>(null)

  const getMagnitudeColor = (magnitude: string) => {
    const mag = Number.parseFloat(magnitude)
    if (mag >= 7) return "bg-destructive text-destructive-foreground"
    if (mag >= 6) return "bg-chart-5 text-white"
    if (mag >= 5) return "bg-chart-4 text-white"
    if (mag >= 4) return "bg-chart-2 text-white"
    return "bg-chart-3 text-white"
  }

  const getMagnitudeLabel = (magnitude: string) => {
    const mag = Number.parseFloat(magnitude)
    if (mag >= 7) return "Sangat Kuat"
    if (mag >= 6) return "Kuat"
    if (mag >= 5) return "Sedang"
    if (mag >= 4) return "Ringan"
    return "Sangat Ringan"
  }

  const filterEarthquakes = (earthquakes: EarthquakeData[]) => {
    let filtered = [...earthquakes]

    // Filter by search term
    if (filters.search) {
      filtered = filtered.filter((eq) => eq.Wilayah && eq.Wilayah.toLowerCase().includes(filters.search.toLowerCase()))
    }

    // Filter by magnitude
    if (filters.magnitude !== "all") {
      filtered = filtered.filter((eq) => {
        const mag = Number.parseFloat(eq.Magnitude || "0")
        switch (filters.magnitude) {
          case "7+":
            return mag >= 7
          case "6+":
            return mag >= 6
          case "5+":
            return mag >= 5
          case "4+":
            return mag >= 4
          case "<4":
            return mag < 4
          default:
            return true
        }
      })
    }

    // Sort earthquakes
    filtered.sort((a, b) => {
      let aValue: number | string
      let bValue: number | string

      switch (filters.sortBy) {
        case "magnitude":
          aValue = Number.parseFloat(a.Magnitude || "0")
          bValue = Number.parseFloat(b.Magnitude || "0")
          break
        case "depth":
          aValue = Number.parseFloat((a.Kedalaman || "0").replace(" km", ""))
          bValue = Number.parseFloat((b.Kedalaman || "0").replace(" km", ""))
          break
        case "region":
          aValue = a.Wilayah || ""
          bValue = b.Wilayah || ""
          break
        case "time":
        default:
          aValue = new Date(`${a.Tanggal || ""} ${a.Jam || ""}`).getTime() || 0
          bValue = new Date(`${b.Tanggal || ""} ${b.Jam || ""}`).getTime() || 0
          break
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return filters.sortOrder === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue)
      }

      return filters.sortOrder === "asc"
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number)
    })

    return filtered
  }

  const filteredEarthquakes = filterEarthquakes(earthquakes)

  const getSortIcon = (column: string) => {
    if (filters.sortBy !== column) return null
    return filters.sortOrder === "asc" ? (
      <TrendingUp className="w-4 h-4 ml-1" />
    ) : (
      <TrendingDown className="w-4 h-4 ml-1" />
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>
            Data Gempa Bumi ({filteredEarthquakes.length} dari {earthquakes.length})
          </span>
          <Badge variant="outline" className="text-xs">
            BMKG Real-time Data
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">
                  <div className="flex items-center">
                    Magnitudo
                    {getSortIcon("magnitude")}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center">
                    Wilayah
                    {getSortIcon("region")}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center">
                    Waktu
                    {getSortIcon("time")}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center">
                    Kedalaman
                    {getSortIcon("depth")}
                  </div>
                </TableHead>
                <TableHead className="w-[100px]">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEarthquakes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    Tidak ada data gempa yang sesuai dengan filter
                  </TableCell>
                </TableRow>
              ) : (
                filteredEarthquakes.map((earthquake, index) => (
                  <TableRow key={index} className="hover:bg-muted/50">
                    <TableCell>
                      <Badge className={getMagnitudeColor(earthquake.Magnitude)}>M {earthquake.Magnitude}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{earthquake.Wilayah}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {earthquake.Tanggal}
                      <br />
                      {earthquake.Jam}
                    </TableCell>
                    <TableCell>{earthquake.Kedalaman}</TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedEarthquake(earthquake)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Badge className={getMagnitudeColor(earthquake.Magnitude)}>
                                M {earthquake.Magnitude}
                              </Badge>
                              {getMagnitudeLabel(earthquake.Magnitude)}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-medium text-foreground">{earthquake.Wilayah}</p>
                                <p className="text-sm text-muted-foreground">
                                  {earthquake.Lintang}, {earthquake.Bujur}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <div>
                                <p className="text-sm font-medium">{earthquake.Tanggal}</p>
                                <p className="text-sm text-muted-foreground">{earthquake.Jam} WIB</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Layers className="w-4 h-4 text-muted-foreground" />
                              <p className="text-sm">Kedalaman: {earthquake.Kedalaman}</p>
                            </div>

                            {earthquake.Potensi && (
                              <div className="p-3 bg-muted rounded-lg">
                                <p className="text-sm font-medium text-foreground">Potensi:</p>
                                <p className="text-sm text-muted-foreground">{earthquake.Potensi}</p>
                              </div>
                            )}

                            <div className="text-xs text-muted-foreground border-t pt-3">
                              <p>Koordinat: {earthquake.Coordinates}</p>
                              <p>Sumber: BMKG Indonesia</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
