'use client'

// Tambahan ini yang penting
export const dynamic = 'force-dynamic'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ArrowLeft,
  Check,
  CreditCard,
  Shield,
  Smartphone,
  Star,
  Users
} from 'lucide-react'
// lanjutkan sama persis seperti sebelumnya...


interface Plan {
  id: string
  name: string
  description: string
  price: number
  category: string
  isActive: boolean
}

export default function PlansPage() {
  const router = useRouter()
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    try {
      const response = await fetch('/api/plans')
      if (response.ok) {
        const data = await response.json()
        setPlans(data)
      }
    } catch (error) {
      console.error('Error fetching plans:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPlanIcon = (category: string) => {
    switch (category) {
      case 'DATA_PRIBADI':
        return <Users className="w-8 h-8 text-blue-600" />
      case 'KEUANGAN':
        return <CreditCard className="w-8 h-8 text-green-600" />
      case 'SOSIAL_MEDIA':
        return <Smartphone className="w-8 h-8 text-purple-600" />
      case 'ALL_IN_ONE':
        return <Star className="w-8 h-8 text-yellow-600" />
      default:
        return <Shield className="w-8 h-8 text-gray-600" />
    }
  }

  const getPlanColor = (category: string) => {
    switch (category) {
      case 'DATA_PRIBADI':
        return 'border-blue-200 bg-blue-50'
      case 'KEUANGAN':
        return 'border-green-200 bg-green-50'
      case 'SOSIAL_MEDIA':
        return 'border-purple-200 bg-purple-50'
      case 'ALL_IN_ONE':
        return 'border-yellow-200 bg-yellow-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId)
    router.push(`/payment?planId=${planId}`)
  }

  const getFeatures = (category: string) => {
    switch (category) {
      case 'DATA_PRIBADI':
        return [
          'Panduan backup data penting',
          'Pengamanan galeri foto',
          'Kunci layar & password',
          'Edukasi kebocoran data',
          'Cek keamanan perangkat'
        ]
      case 'KEUANGAN':
        return [
          'Panduan aman mobile banking',
          'Edukasi QRIS aman',
          'Contoh modus penipuan',
          'Checklist sebelum transfer',
          'Monitoring transaksi'
        ]
      case 'SOSIAL_MEDIA':
        return [
          'Panduan keamanan WhatsApp',
          'Pengaturan privasi IG/FB',
          'Aktivasi 2FA',
          'Cek login mencurigakan',
          'Keamanan TikTok & lainnya'
        ]
      case 'ALL_IN_ONE':
        return [
          'Semua fitur Data Pribadi',
          'Semua fitur Keuangan',
          'Semua fitur Media Sosial',
          'Prioritas support',
          'Harga lebih hemat 40%'
        ]
      default:
        return []
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Memuat paket langganan...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-6xl mx-auto">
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
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Pilih Perlindungan Anda
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan perlindungan digital Anda
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`hover:shadow-lg transition-all cursor-pointer border-2 ${selectedPlan === plan.id ? 'ring-2 ring-blue-500' : ''
                } ${getPlanColor(plan.category)}`}
              onClick={() => handleSelectPlan(plan.id)}
            >
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-2">
                  {getPlanIcon(plan.category)}
                </div>
                <CardTitle className="text-lg font-bold">
                  {plan.name}
                </CardTitle>
                {plan.category === 'ALL_IN_ONE' && (
                  <Badge className="bg-yellow-500 hover:bg-yellow-600">
                    Paling Laris
                  </Badge>
                )}
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-4">
                  <div className="text-3xl font-bold text-gray-800">
                    {formatPrice(plan.price)}
                  </div>
                  <div className="text-sm text-gray-600">/ bulan</div>
                </div>

                <p className="text-sm text-gray-700 mb-4">
                  {plan.description}
                </p>

                <div className="space-y-2 mb-6">
                  {getFeatures(plan.category).map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-left">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className={`w-full ${plan.category === 'ALL_IN_ONE'
                      ? 'bg-yellow-600 hover:bg-yellow-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleSelectPlan(plan.id)
                  }}
                >
                  Pilih Paket Ini
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-yellow-800 mb-2">
            Penting: Keamanan adalah Tanggung Jawab Bersama
          </h3>
          <p className="text-yellow-700 leading-relaxed">
            Tidak ada sistem yang bisa menjamin keamanan 100%. Paket ini membantu mengurangi risiko
            dan memberikan edukasi, tetapi Anda tetap harus waspada terhadap penipuan.
            Jangan pernah memberikan kode OTP atau password kepada siapa pun.
          </p>
        </div>

        {/* Contact Support */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Butuh bantuan memilih paket?{' '}
            <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
              Hubungi Support
            </Button>
          </p>
        </div>
      </div>
    </div>
  )
}
