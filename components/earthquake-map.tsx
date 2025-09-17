"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Map, Layers, Filter, RotateCcw } from "lucide-react"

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

interface MapFilters {
  minMagnitude: number
  maxMagnitude: number
  timeRange: string
}

interface EarthquakeMapProps {
  earthquakes: EarthquakeData[]
}

declare global {
  interface Window {
    L: any
  }
}

export function EarthquakeMap({ earthquakes }: EarthquakeMapProps) {
  const [mapFilters, setMapFilters] = useState<MapFilters>({
    minMagnitude: 0,
    maxMagnitude: 10,
    timeRange: "all",
  })
  const [selectedEarthquake, setSelectedEarthquake] = useState<EarthquakeData | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)

  const filteredEarthquakes = earthquakes.filter((eq) => {
    const magnitude = Number.parseFloat(eq.Magnitude || "0")
    return magnitude >= mapFilters.minMagnitude && magnitude <= mapFilters.maxMagnitude
  })

  useEffect(() => {
    const loadLeaflet = async () => {
      if (typeof window !== "undefined" && !window.L) {
        // Load Leaflet CSS
        const link = document.createElement("link")
        link.rel = "stylesheet"
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        document.head.appendChild(link)

        // Load Leaflet JS
        const script = document.createElement("script")
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        script.onload = () => {
          setMapLoaded(true)
        }
        document.head.appendChild(script)
      } else if (window.L) {
        setMapLoaded(true)
      }
    }

    loadLeaflet()
  }, [])

  useEffect(() => {
    if (mapLoaded && mapRef.current && !mapInstanceRef.current) {
      // Initialize map centered on Indonesia
      const map = window.L.map(mapRef.current).setView([-2.5, 118.0], 5)

      // Add OpenStreetMap tiles
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map)

      mapInstanceRef.current = map
    }
  }, [mapLoaded])

  useEffect(() => {
    if (mapInstanceRef.current && earthquakes.length > 0) {
      // Clear existing markers
      mapInstanceRef.current.eachLayer((layer: any) => {
        if (layer.options && layer.options.isEarthquakeMarker) {
          mapInstanceRef.current.removeLayer(layer)
        }
      })

      // Add new markers
      filteredEarthquakes.forEach((earthquake) => {
        const lat = Number.parseFloat(earthquake.Lintang || "0")
        const lng = Number.parseFloat(earthquake.Bujur || "0")

        if (lat && lng) {
          const magnitude = Number.parseFloat(earthquake.Magnitude || "0")
          const color = getMagnitudeColor(earthquake.Magnitude)
          const size = getMagnitudeSize(earthquake.Magnitude)

          const marker = window.L.circleMarker([lat, lng], {
            radius: size,
            fillColor: color,
            color: "#fff",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8,
            isEarthquakeMarker: true,
          })

          marker.bindPopup(`
            <div class="p-2">
              <h3 class="font-semibold">M ${earthquake.Magnitude}</h3>
              <p class="text-sm">${earthquake.Wilayah}</p>
              <p class="text-xs text-gray-600">${earthquake.Tanggal} ${earthquake.Jam}</p>
              <p class="text-xs">Kedalaman: ${earthquake.Kedalaman}</p>
            </div>
          `)

          marker.on("click", () => {
            setSelectedEarthquake(earthquake)
          })

          marker.addTo(mapInstanceRef.current)
        }
      })
    }
  }, [earthquakes, mapLoaded])

  const getMagnitudeColor = (magnitude: string) => {
    const mag = Number.parseFloat(magnitude)
    if (mag >= 7) return "#dc2626" // red-600
    if (mag >= 6) return "#ea580c" // orange-600
    if (mag >= 5) return "#d97706" // amber-600
    if (mag >= 4) return "#eab308" // yellow-500
    return "#22c55e" // green-500
  }

  const getMagnitudeSize = (magnitude: string) => {
    const mag = Number.parseFloat(magnitude)
    if (mag >= 7) return 20
    if (mag >= 6) return 16
    if (mag >= 5) return 12
    if (mag >= 4) return 8
    return 6
  }

  const resetFilters = () => {
    setMapFilters({
      minMagnitude: 0,
      maxMagnitude: 10,
      timeRange: "all",
    })
  }

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            Kontrol Peta
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Magnitudo Minimum</label>
              <Select
                value={mapFilters.minMagnitude.toString()}
                onValueChange={(value) => setMapFilters({ ...mapFilters, minMagnitude: Number.parseFloat(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">Semua (M ≥ 0)</SelectItem>
                  <SelectItem value="4">M ≥ 4.0</SelectItem>
                  <SelectItem value="5">M ≥ 5.0</SelectItem>
                  <SelectItem value="6">M ≥ 6.0</SelectItem>
                  <SelectItem value="7">M ≥ 7.0</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Magnitudo Maksimum</label>
              <Select
                value={mapFilters.maxMagnitude.toString()}
                onValueChange={(value) => setMapFilters({ ...mapFilters, maxMagnitude: Number.parseFloat(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="4">M ≤ 4.0</SelectItem>
                  <SelectItem value="5">M ≤ 5.0</SelectItem>
                  <SelectItem value="6">M ≤ 6.0</SelectItem>
                  <SelectItem value="7">M ≤ 7.0</SelectItem>
                  <SelectItem value="10">Semua (M ≤ 10)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Rentang Waktu</label>
              <Select
                value={mapFilters.timeRange}
                onValueChange={(value) => setMapFilters({ ...mapFilters, timeRange: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Waktu</SelectItem>
                  <SelectItem value="today">Hari Ini</SelectItem>
                  <SelectItem value="week">7 Hari Terakhir</SelectItem>
                  <SelectItem value="month">30 Hari Terakhir</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Reset</label>
              <Button variant="outline" onClick={resetFilters} className="w-full bg-transparent">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset Filter
              </Button>
            </div>
          </div>

          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              Menampilkan <strong>{filteredEarthquakes.length}</strong> dari <strong>{earthquakes.length}</strong> gempa
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Map Container */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Map className="w-5 h-5 text-primary" />
            Peta Sebaran Gempa Bumi Indonesia
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div ref={mapRef} className="w-full h-96 rounded-lg border" style={{ minHeight: "400px" }} />

            {/* Loading overlay */}
            {!mapLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-lg">
                <div className="text-center p-6">
                  <Map className="w-12 h-12 text-primary mx-auto mb-3 animate-pulse" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Memuat Peta...</h3>
                  <p className="text-sm text-muted-foreground">Menggunakan OpenStreetMap</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-primary" />
            Legenda Peta
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Magnitudo Gempa</h4>
              <div className="space-y-2">
                {[
                  { range: "M ≥ 7.0", color: "#dc2626", label: "Sangat Kuat", size: 20 },
                  { range: "M 6.0-6.9", color: "#ea580c", label: "Kuat", size: 16 },
                  { range: "M 5.0-5.9", color: "#d97706", label: "Sedang", size: 12 },
                  { range: "M 4.0-4.9", color: "#eab308", label: "Ringan", size: 8 },
                  { range: "M < 4.0", color: "#22c55e", label: "Sangat Ringan", size: 6 },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div
                      className="rounded-full border-2 border-white shadow-sm"
                      style={{
                        backgroundColor: item.color,
                        width: `${item.size}px`,
                        height: `${item.size}px`,
                      }}
                    />
                    <div>
                      <span className="text-sm font-medium text-foreground">{item.range}</span>
                      <span className="text-xs text-muted-foreground ml-2">({item.label})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Informasi Peta</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Ukuran marker menunjukkan kekuatan gempa</p>
                <p>• Warna marker menunjukkan tingkat magnitudo</p>
                <p>• Klik marker untuk detail informasi</p>
                <p>• Gunakan filter untuk menyaring data</p>
                <p>• Data diperbarui setiap 5 menit dari BMKG</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Earthquake Details */}
      {selectedEarthquake && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Detail Gempa Terpilih</span>
              <Button variant="ghost" size="sm" onClick={() => setSelectedEarthquake(null)}>
                ✕
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Magnitudo</label>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge
                      className={`${
                        getMagnitudeColor(selectedEarthquake.Magnitude) === "#dc2626"
                          ? "bg-destructive text-destructive-foreground"
                          : getMagnitudeColor(selectedEarthquake.Magnitude) === "#ea580c"
                            ? "bg-chart-5 text-white"
                            : getMagnitudeColor(selectedEarthquake.Magnitude) === "#d97706"
                              ? "bg-chart-4 text-white"
                              : getMagnitudeColor(selectedEarthquake.Magnitude) === "#eab308"
                                ? "bg-chart-2 text-white"
                                : "bg-chart-1 text-white"
                      }`}
                    >
                      M {selectedEarthquake.Magnitude}
                    </Badge>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Lokasi</label>
                  <p className="text-sm text-foreground mt-1">{selectedEarthquake.Wilayah}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Koordinat</label>
                  <p className="text-sm text-foreground mt-1">
                    {selectedEarthquake.Lintang}, {selectedEarthquake.Bujur}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Waktu</label>
                  <p className="text-sm text-foreground mt-1">
                    {selectedEarthquake.Tanggal} - {selectedEarthquake.Jam} WIB
                  </p>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Kedalaman</label>
                  <p className="text-sm text-foreground mt-1">{selectedEarthquake.Kedalaman}</p>
                </div>

                {selectedEarthquake.Potensi && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Potensi</label>
                    <p className="text-sm text-foreground mt-1">{selectedEarthquake.Potensi}</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
