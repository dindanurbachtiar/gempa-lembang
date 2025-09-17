"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  AlertTriangle,
  MapPin,
  Clock,
  Layers,
  RefreshCw,
  Globe,
  BookOpen,
  Shield,
  Users,
  AlertCircle,
} from "lucide-react"
import { Navigation } from "@/components/navigation"
import { DashboardStats } from "@/components/dashboard-stats"
import { EarthquakeFilters, type FilterState } from "@/components/earthquake-filters"
import { EarthquakeTable } from "@/components/earthquake-table"
import { EarthquakeCharts } from "@/components/earthquake-charts"
import { NewsCategories } from "@/components/news-categories"
import { NewsCard, type NewsArticle } from "@/components/news-card"
import { NewsDetailModal } from "@/components/news-detail-modal"
import { NewsSearch } from "@/components/news-search"
import { EarthquakeMap } from "@/components/earthquake-map"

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

interface BMKGXMLResponse {
  gempa: EarthquakeData[]
}

export default function EarthquakeWebsite() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [earthquakes, setEarthquakes] = useState<EarthquakeData[]>([])
  const [lastUpdate, setLastUpdate] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    magnitude: "all",
    sortBy: "magnitude",
    sortOrder: "desc",
  })
  const [newsCategory, setNewsCategory] = useState("all")
  const [newsSearch, setNewsSearch] = useState("")
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)

  const mockNews: NewsArticle[] = [
    {
      id: "1",
      title: "BMKG: Aktivitas Sesar Lembang Perlu Diwaspadai, Potensi Gempa M 6.5",
      excerpt:
        "Badan Meteorologi, Klimatologi, dan Geofisika (BMKG) mengingatkan masyarakat untuk mewaspadai aktivitas Sesar Lembang yang berpotensi menghasilkan gempa dengan magnitudo hingga 6.5.",
      content: `Sesar Lembang merupakan salah satu sesar aktif yang perlu mendapat perhatian khusus di Jawa Barat. Berdasarkan penelitian terbaru, sesar sepanjang 29 kilometer ini memiliki potensi menghasilkan gempa dengan magnitudo hingga 6.5.

"Sesar Lembang melewati wilayah padat penduduk termasuk Bandung Utara, Lembang, dan sekitarnya. Masyarakat perlu memahami risiko dan mempersiapkan diri," ujar Kepala BMKG.

Sesar ini membentang dari Rajamandala di barat hingga Cisarua di timur, melewati beberapa kecamatan di Kabupaten Bandung Barat dan Kota Bandung. Aktivitas sesar ini dapat mempengaruhi lebih dari 8 juta jiwa yang tinggal di wilayah Bandung Raya.

Penelitian menunjukkan bahwa Sesar Lembang memiliki periode ulang gempa sekitar 170-670 tahun. Gempa terakhir yang signifikan terjadi pada tahun 1834.`,
      category: "breaking",
      author: "Tim Redaksi BMKG",
      publishedAt: "2 jam yang lalu",
      readTime: "3 menit",
      imageUrl: "/earthquake-damage-buildings.jpg",
      tags: ["Sesar Lembang", "BMKG", "Bandung", "Breaking News"],
      isBreaking: true,
    },
    {
      id: "2",
      title: "Panduan Lengkap Kesiapsiagaan Menghadapi Gempa Sesar Lembang",
      excerpt:
        "Langkah-langkah praktis yang harus dilakukan masyarakat Bandung Raya untuk menghadapi potensi gempa dari Sesar Lembang.",
      content: `Menghadapi potensi gempa dari Sesar Lembang memerlukan persiapan khusus mengingat karakteristik wilayah Bandung Raya yang padat penduduk.

**Persiapan di Rumah:**
1. Identifikasi titik aman di setiap ruangan
2. Siapkan tas siaga bencana dengan persediaan 3 hari
3. Pastikan jalur evakuasi tidak terhalang
4. Amankan furniture dan barang berat

**Persiapan di Tempat Kerja/Sekolah:**
1. Kenali jalur evakuasi dan titik kumpul
2. Ikuti simulasi rutin
3. Simpan perlengkapan darurat di meja kerja

**Khusus untuk Wilayah Lembang:**
- Waspadai potensi longsor akibat gempa
- Kenali jalur alternatif menuju dataran rendah
- Koordinasi dengan RT/RW untuk sistem peringatan

**Setelah Gempa:**
1. Jauhi bangunan yang rusak
2. Waspada gempa susulan
3. Ikuti arahan petugas
4. Gunakan jalur evakuasi yang telah ditentukan

Ingat, kesiapsiagaan adalah investasi terbaik untuk keselamatan keluarga.`,
      category: "safety",
      author: "BPBD Jawa Barat",
      publishedAt: "1 hari yang lalu",
      readTime: "5 menit",
      imageUrl: "/earthquake-safety-drill-people-under-table.jpg",
      tags: ["Kesiapsiagaan", "Sesar Lembang", "Mitigasi", "Keselamatan"],
    },
    {
      id: "3",
      title: "Mengenal Sesar Lembang: Sejarah, Karakteristik, dan Potensi Bahaya",
      excerpt:
        "Sesar Lembang adalah sesar aktif yang membentang sepanjang 29 km di Jawa Barat. Mari mengenal lebih dalam karakteristik dan sejarahnya.",
      content: `Sesar Lembang merupakan struktur geologi penting yang membentang dari barat ke timur sepanjang 29 kilometer di wilayah Jawa Barat.

**Karakteristik Sesar Lembang:**
- Panjang: 29 km (Rajamandala - Cisarua)
- Jenis: Sesar naik (thrust fault)
- Kedalaman: 0-15 km
- Potensi magnitudo: hingga 6.5
- Periode ulang: 170-670 tahun

**Sejarah Aktivitas:**
Catatan sejarah menunjukkan gempa signifikan terakhir terjadi pada 1834. Penelitian paleoseismologi mengungkap jejak aktivitas sesar dalam ribuan tahun terakhir.

**Wilayah Terdampak:**
- Kabupaten Bandung Barat: Lembang, Parongpong, Cisarua
- Kota Bandung: Bandung Utara, Sukasari
- Kabupaten Bandung: Cilengkrang, Cileunyi

**Dampak Potensial:**
Gempa dari Sesar Lembang dapat menyebabkan:
- Guncangan kuat (MMI VII-VIII) di sekitar sesar
- Kerusakan bangunan tidak tahan gempa
- Longsor di lereng-lereng curam
- Gangguan infrastruktur vital

**Penelitian Terkini:**
ITB dan BMKG terus memantau aktivitas sesar melalui jaringan seismograf dan GPS untuk deteksi dini pergerakan.`,
      category: "education",
      author: "Dr. Mudrik Rahmawan Darmawan, ITB",
      publishedAt: "3 hari yang lalu",
      readTime: "6 menit",
      imageUrl: "/seismograph-earthquake-measurement-scientific-inst.jpg",
      tags: ["Sesar Lembang", "Geologi", "Edukasi", "ITB"],
    },
    {
      id: "4",
      title: "Sistem Monitoring Sesar Lembang: Teknologi untuk Keselamatan Masyarakat",
      excerpt:
        "ITB dan BMKG mengembangkan sistem monitoring khusus untuk Sesar Lembang menggunakan teknologi seismograf dan GPS terdepan.",
      content: `Mengingat potensi bahaya Sesar Lembang, ITB bersama BMKG mengembangkan sistem monitoring komprehensif untuk memantau aktivitas sesar secara real-time.

**Komponen Sistem Monitoring:**
1. **Jaringan Seismograf:** 15 stasiun seismograf tersebar di sekitar sesar
2. **GPS Geodetik:** 8 titik pengamatan untuk deteksi pergerakan permukaan
3. **Accelerograph:** Alat ukur percepatan tanah di lokasi strategis
4. **Sistem Telemetri:** Transmisi data real-time ke pusat monitoring

**Lokasi Monitoring:**
- Stasiun Lembang (pusat koordinasi)
- Parongpong, Cisarua, Cihideung
- Dago, Setiabudi, Sukasari
- Rajamandala, Batujajar

**Teknologi Terdepan:**
- Seismometer broadband dengan sensitivitas tinggi
- GPS dengan akurasi milimeter
- Sistem komunikasi satelit untuk area terpencil
- Artificial Intelligence untuk analisis pola

**Manfaat untuk Masyarakat:**
- Deteksi dini aktivitas tidak normal
- Pemetaan zona bahaya yang akurat
- Informasi risiko untuk perencanaan pembangunan
- Edukasi masyarakat berbasis data ilmiah

**Kolaborasi Internasional:**
Sistem ini dikembangkan dengan dukungan dari Jepang (JICA) dan mengadopsi teknologi terbaik dari negara-negara rawan gempa.

Data dari sistem ini tersedia untuk penelitian dan digunakan dalam penyusunan kebijakan mitigasi bencana di Jawa Barat.`,
      category: "education",
      author: "Prof. Irwan Meilano, ITB",
      publishedAt: "1 minggu yang lalu",
      readTime: "7 menit",
      imageUrl: "/earthquake-early-warning-system-technology-seismog.jpg",
      tags: ["Monitoring", "Teknologi", "ITB", "BMKG"],
    },
  ]

  const fetchEarthquakeData = async () => {
    try {
      setLoading(true)
      const response = await fetch("https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.xml")

      if (!response.ok) {
        throw new Error("Gagal mengambil data gempa")
      }

      const xmlText = await response.text()
      const parser = new DOMParser()
      const xmlDoc = parser.parseFromString(xmlText, "text/xml")

      // Parse XML data
      const gempaElements = xmlDoc.getElementsByTagName("gempa")
      const earthquakeData: EarthquakeData[] = []

      for (let i = 0; i < gempaElements.length; i++) {
        const gempa = gempaElements[i]
        const earthquake: EarthquakeData = {
          Tanggal: gempa.getElementsByTagName("Tanggal")[0]?.textContent || "",
          Jam: gempa.getElementsByTagName("Jam")[0]?.textContent || "",
          DateTime: gempa.getElementsByTagName("DateTime")[0]?.textContent || "",
          Coordinates: gempa.getElementsByTagName("Coordinates")[0]?.textContent || "",
          Lintang: gempa.getElementsByTagName("Lintang")[0]?.textContent || "",
          Bujur: gempa.getElementsByTagName("Bujur")[0]?.textContent || "",
          Magnitude: gempa.getElementsByTagName("Magnitude")[0]?.textContent || "",
          Kedalaman: gempa.getElementsByTagName("Kedalaman")[0]?.textContent || "",
          Wilayah: gempa.getElementsByTagName("Wilayah")[0]?.textContent || "",
          Potensi: gempa.getElementsByTagName("Potensi")[0]?.textContent || "",
        }
        earthquakeData.push(earthquake)
      }

      setEarthquakes(earthquakeData)
      setLastUpdate(new Date().toLocaleString("id-ID"))
      setError("")
    } catch (err) {
      setError("Gagal memuat data gempa. Silakan coba lagi.")
      console.error("Error fetching earthquake data:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEarthquakeData()
    const interval = setInterval(fetchEarthquakeData, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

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

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4 py-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Sistem Informasi Sesar Lembang</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Monitoring dan informasi terkini aktivitas Sesar Lembang untuk keselamatan masyarakat Bandung Raya
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-2 bg-primary/20 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span>Panjang Sesar: 29 km</span>
          </div>
          <div className="flex items-center gap-2 bg-secondary/20 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-secondary rounded-full"></div>
            <span>Potensi Magnitudo: 6.5</span>
          </div>
          <div className="flex items-center gap-2 bg-accent/20 px-3 py-1 rounded-full">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span>Populasi Terdampak: 8+ Juta</span>
          </div>
        </div>
      </div>

      <DashboardStats earthquakes={earthquakes} />

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Status Sistem
            </CardTitle>
            <Button
              onClick={fetchEarthquakeData}
              disabled={loading}
              size="sm"
              className="bg-primary hover:bg-primary/90"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Perbarui Data
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-chart-1 rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">Sistem aktif • Data real-time dari BMKG</span>
            </div>
            {lastUpdate && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{lastUpdate}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Gempa Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="text-center py-8">
              <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full mx-auto mb-2"></div>
              <p className="text-muted-foreground">Memuat data gempa...</p>
            </div>
          )}

          {error && (
            <div className="text-center py-8">
              <AlertTriangle className="w-8 h-8 text-destructive mx-auto mb-2" />
              <p className="text-destructive">{error}</p>
            </div>
          )}

          {!loading && !error && earthquakes.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {earthquakes.slice(0, 6).map((earthquake, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg font-semibold">M {earthquake.Magnitude}</CardTitle>
                      <Badge className={getMagnitudeColor(earthquake.Magnitude)}>
                        {getMagnitudeLabel(earthquake.Magnitude)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground leading-relaxed">{earthquake.Wilayah}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {earthquake.Tanggal} - {earthquake.Jam}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Kedalaman: {earthquake.Kedalaman}</span>
                    </div>

                    {earthquake.Potensi && (
                      <Badge variant="outline" className="text-xs">
                        {earthquake.Potensi}
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )

  const renderEarthquakeInfo = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Sistem Informasi Gempa Bumi</h2>
        <p className="text-muted-foreground">Data lengkap gempa bumi dari BMKG dengan filter dan analisis</p>
      </div>

      {loading && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="text-muted-foreground">Memuat data gempa...</p>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="border-destructive">
          <CardContent className="p-12 text-center">
            <AlertTriangle className="w-8 h-8 text-destructive mx-auto mb-2" />
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {!loading && !error && earthquakes.length > 0 && (
        <>
          <EarthquakeFilters onFilterChange={setFilters} />
          <EarthquakeCharts earthquakes={earthquakes} />
          <EarthquakeTable earthquakes={earthquakes} filters={filters} />
        </>
      )}

      {!loading && !error && earthquakes.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Tidak ada data gempa yang tersedia saat ini.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderNews = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Berita & Artikel Gempa</h2>
        <p className="text-muted-foreground">Informasi terkini, edukasi, dan tips keselamatan gempa bumi</p>
      </div>

      <div className="space-y-4">
        <NewsSearch onSearch={setNewsSearch} />
        <NewsCategories activeCategory={newsCategory} onCategoryChange={setNewsCategory} />
      </div>

      {filteredNews.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">
              {newsSearch ? "Tidak ada berita yang sesuai dengan pencarian" : "Tidak ada berita dalam kategori ini"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((article) => (
            <NewsCard key={article.id} article={article} onReadMore={setSelectedArticle} />
          ))}
        </div>
      )}

      <NewsDetailModal article={selectedArticle} isOpen={!!selectedArticle} onClose={() => setSelectedArticle(null)} />
    </div>
  )

  const renderMap = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Peta Dampak Sesar Lembang</h2>
        <p className="text-muted-foreground">Visualisasi wilayah terdampak dan sebaran gempa terkait Sesar Lembang</p>
      </div>

      {loading && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-accent border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="text-muted-foreground">Memuat data gempa...</p>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="border-destructive">
          <CardContent className="p-12 text-center">
            <AlertTriangle className="w-8 h-8 text-destructive mx-auto mb-2" />
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {!loading && !error && earthquakes.length > 0 && <EarthquakeMap earthquakes={earthquakes} />}

      {!loading && !error && earthquakes.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Tidak ada data gempa yang tersedia untuk ditampilkan di peta.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderEducation = () => (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Edukasi Sesar Lembang</h2>
        <p className="text-muted-foreground">Pelajari tentang Sesar Lembang dan cara menghadapi risikonya</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Mengenal Sesar Lembang
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Sesar Lembang adalah sesar aktif sepanjang 29 km yang membentang dari Rajamandala hingga Cisarua.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Panjang Sesar:</span>
                <span className="font-medium">29 km</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Jenis Sesar:</span>
                <span className="font-medium">Thrust Fault</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Potensi Magnitudo:</span>
                <span className="font-medium text-destructive">Hingga 6.5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Periode Ulang:</span>
                <span className="font-medium">170-670 tahun</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-secondary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-secondary" />
              Kesiapsiagaan Bencana
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Langkah-langkah penting untuk mempersiapkan diri menghadapi gempa Sesar Lembang.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                <span className="text-sm">Siapkan tas siaga bencana</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                <span className="text-sm">Kenali jalur evakuasi</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                <span className="text-sm">Amankan furniture berat</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2"></div>
                <span className="text-sm">Ikuti simulasi rutin</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              Wilayah Terdampak
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Wilayah yang berpotensi terdampak langsung oleh aktivitas Sesar Lembang.
            </p>
            <div className="space-y-2">
              <div className="text-sm">
                <span className="font-medium">Kab. Bandung Barat:</span>
                <br />
                <span className="text-muted-foreground">Lembang, Parongpong, Cisarua</span>
              </div>
              <div className="text-sm">
                <span className="font-medium">Kota Bandung:</span>
                <br />
                <span className="text-muted-foreground">Bandung Utara, Sukasari</span>
              </div>
              <div className="text-sm">
                <span className="font-medium">Kab. Bandung:</span>
                <br />
                <span className="text-muted-foreground">Cilengkrang, Cileunyi</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-destructive" />
            Tips Keselamatan Saat Gempa
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-3">
              <h4 className="font-semibold text-primary">Saat Gempa Terjadi</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Drop, Cover, Hold On</li>
                <li>• Berlindung di bawah meja kuat</li>
                <li>• Jauhi jendela dan cermin</li>
                <li>• Jangan panik dan berlari keluar</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-secondary">Setelah Gempa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Periksa kondisi diri dan sekitar</li>
                <li>• Matikan gas dan listrik</li>
                <li>• Keluar dengan hati-hati</li>
                <li>• Waspada gempa susulan</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-accent">Khusus Lembang</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Waspada potensi longsor</li>
                <li>• Gunakan jalur evakuasi aman</li>
                <li>• Koordinasi dengan RT/RW</li>
                <li>• Menuju dataran yang lebih rendah</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const filterNews = (articles: NewsArticle[]) => {
    let filtered = [...articles]

    if (newsCategory !== "all") {
      filtered = filtered.filter((article) => article.category === newsCategory)
    }

    if (newsSearch) {
      filtered = filtered.filter(
        (article) =>
          (article.title && article.title.toLowerCase().includes(newsSearch.toLowerCase())) ||
          (article.excerpt && article.excerpt.toLowerCase().includes(newsSearch.toLowerCase())) ||
          (article.tags && article.tags.some((tag) => tag && tag.toLowerCase().includes(newsSearch.toLowerCase()))),
      )
    }

    return filtered
  }

  const filteredNews = filterNews(mockNews)

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">SESAR LEMBANG INFO</h1>
                <p className="text-xs text-muted-foreground">Sistem Informasi & Monitoring Sesar Lembang</p>
              </div>
            </div>
            <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        {activeSection === "dashboard" && renderDashboard()}
        {activeSection === "earthquake" && renderEarthquakeInfo()}
        {activeSection === "education" && renderEducation()}
        {activeSection === "news" && renderNews()}
        {activeSection === "map" && renderMap()}
      </main>

<footer className="border-t bg-slate-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Logo and Address */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src="public/diskominfo.png" alt="Diskominfo Jabar" className="w-16 h-16" />
                <div>
                  <h3 className="font-bold text-lg">Dinas Komunikasi dan Informatika</h3>
                  <p className="text-sm text-gray-300">Provinsi Jawa Barat</p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>Jl. Tamansari No.55, Bandung, Jawa Barat</span>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Email</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>diskominfo@jabarprov.go.id</span>
                </div>
              </div>
            </div>

            {/* Nomor Telepon */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Nomor Telepon</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>+622-2502898</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Sosial Media</h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/people/Diskominfo-Jabar/100064438461544/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/diskominfojabar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.644.069-4.849.069-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.281-.073-1.689-.073-4.948 0-3.204.013-3.668.07-4.948.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.689-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/diskominfojabar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@diskominfojabar6370"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@diskominfo.jabar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-600 mt-6 pt-6 text-center text-sm text-gray-400 space-y-2">
            <p>
              <strong>Sumber Data:</strong> Badan Meteorologi, Klimatologi, dan Geofisika
            </p>
            <p className="text-xs">© 2025 Dinas Komunikasi dan Informatika Provinsi Jawa Barat</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
