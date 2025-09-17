"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, BarChart3 } from "lucide-react"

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

interface EarthquakeChartsProps {
  earthquakes: EarthquakeData[]
}

export function EarthquakeCharts({ earthquakes }: EarthquakeChartsProps) {
  // Prepare magnitude distribution data
  const getMagnitudeDistribution = () => {
    const distribution = {
      "M < 4.0": 0,
      "M 4.0-4.9": 0,
      "M 5.0-5.9": 0,
      "M 6.0-6.9": 0,
      "M ≥ 7.0": 0,
    }

    earthquakes.forEach((eq) => {
      const mag = Number.parseFloat(eq.Magnitude || "0")
      if (mag < 4.0) distribution["M < 4.0"]++
      else if (mag < 5.0) distribution["M 4.0-4.9"]++
      else if (mag < 6.0) distribution["M 5.0-5.9"]++
      else if (mag < 7.0) distribution["M 6.0-6.9"]++
      else distribution["M ≥ 7.0"]++
    })

    return Object.entries(distribution).map(([range, count]) => ({
      range,
      count,
    }))
  }

  // Prepare depth distribution data
  const getDepthDistribution = () => {
    const distribution = {
      "Dangkal (0-70km)": 0,
      "Menengah (70-300km)": 0,
      "Dalam (>300km)": 0,
    }

    earthquakes.forEach((eq) => {
      const depth = Number.parseFloat((eq.Kedalaman || "0").replace(" km", ""))
      if (depth <= 70) distribution["Dangkal (0-70km)"]++
      else if (depth <= 300) distribution["Menengah (70-300km)"]++
      else distribution["Dalam (>300km)"]++
    })

    return Object.entries(distribution).map(([category, count]) => ({
      name: category,
      value: count,
    }))
  }

  const magnitudeData = getMagnitudeDistribution()
  const depthData = getDepthDistribution()

  const COLORS = ["#4ade80", "#facc15", "#60a5fa", "#f97316", "#ec4899"]

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Distribusi Magnitudo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={magnitudeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Distribusi Kedalaman
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={depthData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {depthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
