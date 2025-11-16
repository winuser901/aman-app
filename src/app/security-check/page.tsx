'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Shield, ArrowLeft, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface ChecklistItem {
  id: string
  category: string
  title: string
  description: string
  difficultyLevel: string
  userStatus?: {
    status: string
    lastUpdatedAt: string
  }
}

export default function SecurityCheckPage() {
  const router = useRouter()
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<{ [key: string]: boolean }>({})
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(true)
  const [calculating, setCalculating] = useState(false)
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    fetchChecklistItems()
  }, [])

  const fetchChecklistItems = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        router.push('/login')
        return
      }

      const response = await fetch('/api/security/checklist', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setChecklistItems(data)
      }
    } catch (error) {
      console.error('Error fetching checklist:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAnswer = (answer: boolean) => {
    const currentItem = checklistItems[currentQuestion]
    setAnswers(prev => ({
      ...prev,
      [currentItem.id]: answer
    }))

    if (currentQuestion < checklistItems.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateScore()
    }
  }

  const calculateScore = () => {
    setCalculating(true)
    
    setTimeout(() => {
      const totalQuestions = checklistItems.length
      const safeAnswers = Object.values(answers).filter(answer => answer === true).length
      const calculatedScore = Math.round((safeAnswers / totalQuestions) * 100)
      setScore(calculatedScore)
      setShowResults(true)
      setCalculating(false)
    }, 2000)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers({})
    setScore(0)
    setShowResults(false)
  }

  const getScoreColor = (score: number) => {
    if (score < 40) return 'text-red-600'
    if (score < 70) return 'text-yellow-600'
    return 'text-green-600'
  }

  const getScoreBgColor = (score: number) => {
    if (score < 40) return 'bg-red-100'
    if (score < 70) return 'bg-yellow-100'
    return 'bg-green-100'
  }

  const getScoreIcon = (score: number) => {
    if (score < 40) return <AlertTriangle className="w-8 h-8 text-red-600" />
    if (score < 70) return <AlertTriangle className="w-8 h-8 text-yellow-600" />
    return <CheckCircle className="w-8 h-8 text-green-600" />
  }

  const getScoreText = (score: number) => {
    if (score < 40) return 'Berbahaya - Segera Perbaiki!'
    if (score < 70) return 'Cukup Aman - Masih Perlu Perhatian'
    return 'Aman - Pertahankan Kebiasaan Baik!'
  }

  const getRecommendations = (score: number) => {
    if (score < 40) {
      return [
        'Segera aktifkan langganan perlindungan digital',
        'Ubah password semua akun penting Anda',
        'Aktifkan 2FA di WhatsApp dan media sosial',
        'Jangan pernah berikan kode OTP kepada siapa pun',
        'Periksa pengaturan privasi di semua aplikasi'
      ]
    } else if (score < 70) {
      return [
        'Lengkapi checklist keamanan yang belum terselesaikan',
        'Update aplikasi secara rutin',
        'Gunakan password berbeda untuk setiap akun',
        'Backup data penting secara berkala'
      ]
    } else {
      return [
        'Pertahankan kebiasaan baik dalam keamanan digital',
        'Tetap waspada terhadap link mencurigakan',
        'Edukasi keluarga tentang keamanan digital',
        'Update pengetahuan tentang modus penipuan terbaru'
      ]
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Memuat pertanyaan keamanan...</p>
          </div>
        </div>
      </div>
    )
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center py-8">
            <Button
              variant="ghost"
              onClick={() => router.push('/dashboard')}
              className="mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Dashboard
            </Button>
            <div className="flex justify-center mb-4">
              <Shield className="w-16 h-16 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Hasil Pemeriksaan Keamanan
            </h1>
            <p className="text-gray-600">
              Berdasarkan jawaban Anda, berikut adalah skor keamanan digital Anda
            </p>
          </div>

          {/* Score Card */}
          <Card className="mb-6">
            <CardContent className="p-8 text-center">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${getScoreBgColor(score)} mb-4`}>
                {getScoreIcon(score)}
              </div>
              <div className={`text-5xl font-bold ${getScoreColor(score)} mb-2`}>
                {score}/100
              </div>
              <div className="text-xl font-semibold text-gray-700 mb-4">
                {getScoreText(score)}
              </div>
              <Progress value={score} className="h-4 mb-4" />
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Rekomendasi Prioritas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getRecommendations(score).map((rec, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{rec}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            <Button
              onClick={resetQuiz}
              variant="outline"
              className="flex-1"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Uji Lagi
            </Button>
            <Button
              onClick={() => router.push('/plans')}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Aktifkan Perlindungan
            </Button>
          </div>

          {/* Important Notice */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold text-yellow-800 mb-2">
              Ingat Selalu:
            </h3>
            <p className="text-sm text-yellow-700">
              Keamanan digital adalah proses berkelanjutan. Hasil ini hanya gambaran umum 
              dan bukan jaminan keamanan 100%. Tetap waspada dan terus belajar tentang 
              ancaman digital terbaru.
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (calculating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Menghitung Skor Keamanan...
            </h2>
            <p className="text-gray-600">
              Kami menganalisis jawaban Anda untuk memberikan rekomendasi terbaik
            </p>
          </div>
        </div>
      </div>
    )
  }

  const currentItem = checklistItems[currentQuestion]
  const progress = ((currentQuestion + 1) / checklistItems.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center py-8">
          <Button
            variant="ghost"
            onClick={() => router.push('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Dashboard
          </Button>
          <div className="flex justify-center mb-4">
            <Shield className="w-16 h-16 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Cek Keamanan Digital
          </h1>
          <p className="text-gray-600">
            Jawab pertanyaan berikut untuk mengetahui tingkat keamanan digital Anda
          </p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Pertanyaan {currentQuestion + 1} dari {checklistItems.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        {currentItem && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-xl">
                {currentItem.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-6">
                {currentItem.description}
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => handleAnswer(false)}
                  variant="outline"
                  className="h-16 text-lg border-red-200 hover:bg-red-50 hover:border-red-300"
                >
                  ❌ Tidak
                </Button>
                <Button
                  onClick={() => handleAnswer(true)}
                  className="h-16 text-lg bg-green-600 hover:bg-green-700"
                >
                  ✅ Ya
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Category Badge */}
        <div className="text-center">
          <Badge variant="secondary" className="text-sm">
            Kategori: {currentItem?.category.replace('_', ' ')}
          </Badge>
        </div>

        {/* Important Notice */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            <strong>Jujur dalam menjawab:</strong> Jawaban yang jujur akan membantu kami 
            memberikan rekomendasi yang tepat untuk meningkatkan keamanan digital Anda.
          </p>
        </div>
      </div>
    </div>
  )
}