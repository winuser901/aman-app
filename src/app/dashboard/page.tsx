'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Shield, ArrowRight, AlertTriangle, CheckCircle, Clock, Star, Settings, LogOut, CreditCard } from 'lucide-react'

interface User {
  id: string
  name: string
  email: string
  phone: string
  role: string
}

interface UserSubscription {
  id: string
  status: string
  startDate?: string
  endDate?: string
  plan: {
    name: string
    category: string
    price: number
  }
}

interface SecurityScore {
  score: number
  level: 'DANGEROUS' | 'WARNING' | 'SAFE'
  recommendations: string[]
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [subscription, setSubscription] = useState<UserSubscription | null>(null)
  const [securityScore, setSecurityScore] = useState<SecurityScore | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      router.push('/login')
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    
    fetchUserData(parsedUser.id, token)
  }, [])

  const fetchUserData = async (userId: string, token: string) => {
    try {
      // Fetch subscription
      const subResponse = await fetch('/api/subscriptions/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (subResponse.ok) {
        const subData = await subResponse.json()
        setSubscription(subData)
      }

      // Fetch security score
      const scoreResponse = await fetch('/api/security/score', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (scoreResponse.ok) {
        const scoreData = await scoreResponse.json()
        setSecurityScore(scoreData)
      }
    } catch (error) {
      console.error('Error fetching user data:', error)
    } finally {
      setLoading(false)
    }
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

  const getScoreIcon = (level: string) => {
    switch (level) {
      case 'DANGEROUS':
        return <AlertTriangle className="w-8 h-8 text-red-600" />
      case 'WARNING':
        return <Clock className="w-8 h-8 text-yellow-600" />
      case 'SAFE':
        return <CheckCircle className="w-8 h-8 text-green-600" />
      default:
        return <Shield className="w-8 h-8 text-gray-600" />
    }
  }

  const getScoreText = (level: string) => {
    switch (level) {
      case 'DANGEROUS':
        return 'Berbahaya'
      case 'WARNING':
        return 'Butuh Perbaikan'
      case 'SAFE':
        return 'Cukup Aman'
      default:
        return 'Tidak Diketahui'
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Memuat dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard Perlindungan
            </h1>
            <p className="text-gray-600">
              Selamat datang kembali, {user?.name}!
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => router.push('/plans')}
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Upgrade Paket
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Keluar
            </Button>
          </div>
        </div>

        {/* Alert for non-subscribed users */}
        {(!subscription || subscription.status !== 'ACTIVE') && (
          <Alert className="mb-6 border-yellow-200 bg-yellow-50">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              <strong>Perlindungan Anda Tidak Aktif</strong> - 
              {subscription?.status === 'PENDING' 
                ? ' Pembayaran Anda sedang diverifikasi. Mohon tunggu proses verifikasi selesai.'
                : ' Pilih paket langganan untuk mengaktifkan perlindungan digital Anda.'
              }
              <Button
                variant="link"
                onClick={() => router.push('/plans')}
                className="p-0 h-auto text-yellow-800 underline ml-2"
              >
                Pilih Paket Sekarang
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Security Score Card */}
        {securityScore && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Skor Keamanan Digital Anda
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${getScoreBgColor(securityScore.score)} mb-4`}>
                    {getScoreIcon(securityScore.level)}
                  </div>
                  <div className={`text-4xl font-bold ${getScoreColor(securityScore.score)}`}>
                    {securityScore.score}/100
                  </div>
                  <div className="text-lg font-semibold text-gray-700 mt-2">
                    {getScoreText(securityScore.level)}
                  </div>
                  <Progress 
                    value={securityScore.score} 
                    className="mt-4 h-3"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Rekomendasi Prioritas:</h4>
                  <div className="space-y-2">
                    {securityScore.recommendations.map((rec, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <ArrowRight className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Subscription Status */}
        {subscription && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5" />
                Status Langganan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Paket Aktif</div>
                  <div className="font-semibold">{subscription.plan.name}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Status</div>
                  <Badge 
                    className={
                      subscription.status === 'ACTIVE' 
                        ? 'bg-green-100 text-green-800'
                        : subscription.status === 'PENDING'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }
                  >
                    {subscription.status === 'ACTIVE' 
                      ? 'Aktif'
                      : subscription.status === 'PENDING'
                      ? 'Menunggu Verifikasi'
                      : 'Tidak Aktif'
                    }
                  </Badge>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Berlaku Sampai</div>
                  <div className="font-semibold">
                    {subscription.endDate ? formatDate(subscription.endDate) : '-'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Cek Keamanan</h3>
              <p className="text-gray-600 mb-4">Periksa keamanan perangkat Anda</p>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => router.push('/security-check')}
              >
                Mulai Cek
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <Settings className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Panduan Keamanan</h3>
              <p className="text-gray-600 mb-4">Pelajari cara aman berdigital</p>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => router.push('/guides')}
              >
                Lihat Panduan
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6 text-center">
              <CreditCard className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Kelola Langganan</h3>
              <p className="text-gray-600 mb-4">Lihat status dan perpanjang paket</p>
              <Button 
                className="w-full bg-purple-600 hover:bg-purple-700"
                onClick={() => router.push('/subscription')}
              >
                Kelola
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Important Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            Ingat Selalu: Keamanan Adalah Tanggung Jawab Kita Bersama
          </h3>
          <p className="text-blue-700 leading-relaxed">
            Aplikasi ini membantu mengurangi risiko penipuan digital, tetapi kewaspadaan Anda 
            adalah perlindungan terbaik. Jangan pernah memberikan kode OTP, password, atau data pribadi 
            kepada siapa pun yang tidak Anda kenal.
          </p>
        </div>
      </div>
    </div>
  )
}