"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, AlertTriangle, Activity, MapPin } from "lucide-react"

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

interface DashboardStatsProps {
  earthquakes: EarthquakeData[]
}

export function DashboardStats({ earthquakes }: DashboardStatsProps) {
  const getStats = () => {
    if (!earthquakes.length) return { total: 0, strong: 0, today: 0, avgMagnitude: 0 }

    const today = new Date().toISOString().split("T")[0]
    const todayEarthquakes = earthquakes.filter((eq) => eq.DateTime && eq.DateTime.includes(today))

    const strongEarthquakes = earthquakes.filter((eq) => Number.parseFloat(eq.Magnitude) >= 5.0)

    const avgMagnitude = earthquakes.reduce((sum, eq) => sum + Number.parseFloat(eq.Magnitude), 0) / earthquakes.length

    return {
      total: earthquakes.length,
      strong: strongEarthquakes.length,
      today: todayEarthquakes.length,
      avgMagnitude: avgMagnitude.toFixed(1),
    }
  }

  const stats = getStats()

  const statCards = [
    {
      title: "Total Gempa",
      value: stats.total,
      description: "7 hari terakhir",
      icon: Activity,
      color: "text-chart-3",
    },
    {
      title: "Gempa Kuat",
      value: stats.strong,
      description: "M ≥ 5.0",
      icon: AlertTriangle,
      color: "text-chart-4",
    },
    {
      title: "Hari Ini",
      value: stats.today,
      description: "Gempa terbaru",
      icon: TrendingUp,
      color: "text-chart-1",
    },
    {
      title: "Rata-rata Magnitudo",
      value: stats.avgMagnitude,
      description: "Semua gempa",
      icon: MapPin,
      color: "text-chart-2",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className={`w-4 h-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
