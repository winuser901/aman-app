'use client'

// Tambahan ini yang penting
export const dynamic = 'force-dynamic'

import { Suspense, useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
// lanjutkan sama persis seperti sebelumnya...

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Shield, ArrowLeft, Upload, AlertTriangle, CheckCircle, CreditCard } from 'lucide-react'

interface Plan {
  id: string
  name: string
  description: string
  price: number
  category: string
}

function PaymentPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planId = searchParams.get('planId')

  const [plan, setPlan] = useState<Plan | null>(null)
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    paymentMethod: 'TRANSFER',
    amount: 0,
    paymentDate: new Date().toISOString().split('T')[0],
    proofImage: null as File | null
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!planId) {
      router.push('/plans')
      return
    }
    fetchPlan(planId)
  }, [planId, router])

  const fetchPlan = async (id: string) => {
    try {
      const response = await fetch('/api/plans')
      if (response.ok) {
        const plans = await response.json()
        const selectedPlan = plans.find((p: Plan) => p.id === id)
        if (selectedPlan) {
          setPlan(selectedPlan)
          setFormData(prev => ({ ...prev, amount: selectedPlan.price }))
        } else {
          router.push('/plans')
        }
      }
    } catch (error) {
      console.error('Error fetching plan:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Check file type
      if (!file.type.startsWith('image/')) {
        setError('Harap upload file gambar (JPG/PNG)')
        return
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran file maksimal 5MB')
        return
      }

      setFormData(prev => ({ ...prev, proofImage: file }))
      setError('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!plan) {
      setError('Paket tidak ditemukan')
      return
    }

    if (!formData.proofImage) {
      setError('Harap upload bukti pembayaran')
      return
    }

    setUploading(true)

    try {
      // Create form data for file upload
      const uploadFormData = new FormData()
      uploadFormData.append('planId', plan.id)
      uploadFormData.append('amount', formData.amount.toString())
      uploadFormData.append('paymentMethod', formData.paymentMethod)
      uploadFormData.append('paymentDate', formData.paymentDate)
      uploadFormData.append('proofImage', formData.proofImage)

      const token = localStorage.getItem('token')
      const response = await fetch('/api/payments/upload-proof', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: uploadFormData
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess('Bukti pembayaran berhasil diupload! Menunggu verifikasi admin.')
        setTimeout(() => {
          router.push('/dashboard')
        }, 3000)
      } else {
        setError(data.error || 'Upload bukti pembayaran gagal')
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setUploading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Memuat detail pembayaran...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-12">
            <AlertTriangle className="w-16 h-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Paket Tidak Ditemukan</h2>
            <Button onClick={() => router.push('/plans')}>
              Kembali ke Pilihan Paket
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center py-8">
          <Button
            variant="ghost"
            onClick={() => router.push('/plans')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Pilihan Paket
          </Button>
          <div className="flex justify-center mb-4">
            <CreditCard className="w-16 h-16 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Pembayaran Langganan
          </h1>
          <p className="text-gray-600">
            Selesaikan pembayaran untuk mengaktifkan perlindungan digital Anda
          </p>
        </div>

        {/* Plan Summary */}
        <Card className="mb-6 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-blue-800">Ringkasan Pembayaran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700">Paket:</span>
                <span className="font-semibold">{plan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Harga:</span>
                <span className="font-bold text-lg text-blue-800">{formatPrice(plan.price)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Durasi:</span>
                <span className="font-semibold">1 Bulan</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Instructions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Cara Pembayaran</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold mb-2">Transfer Bank:</h4>
                <div className="space-y-1 text-sm">
                  <p><strong>Bank:</strong> BCA</p>
                  <p><strong>No. Rekening:</strong> 123-456-7890</p>
                  <p><strong>Atas Nama:</strong> PT Aman Digital Indonesia</p>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold mb-2">QRIS:</h4>
                <p className="text-sm text-gray-600">
                  Scan QRIS berikut untuk pembayaran cepat
                </p>
                <div className="mt-2 p-8 bg-white border-2 border-dashed border-gray-300 rounded-lg text-center">
                  <div className="text-gray-500">
                    [QRIS Placeholder - 1234567890]
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Form */}
        <Card>
          <CardHeader>
            <CardTitle>Upload Bukti Pembayaran</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Payment Method */}
              <div>
                <Label htmlFor="paymentMethod">Metode Pembayaran</Label>
                <select
                  id="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="TRANSFER">Transfer Bank</option>
                  <option value="QRIS">QRIS</option>
                  <option value="EWALLET">E-Wallet</option>
                </select>
              </div>

              {/* Amount */}
              <div>
                <Label htmlFor="amount">Jumlah Pembayaran</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: parseInt(e.target.value) }))}
                  className="mt-1"
                  required
                />
              </div>

              {/* Payment Date */}
              <div>
                <Label htmlFor="paymentDate">Tanggal Pembayaran</Label>
                <Input
                  id="paymentDate"
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentDate: e.target.value }))}
                  className="mt-1"
                  required
                />
              </div>

              {/* Proof Image */}
              <div>
                <Label htmlFor="proofImage">Upload Bukti Pembayaran</Label>
                <div className="mt-1">
                  <input
                    id="proofImage"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('proofImage')?.click()}
                    className="w-full"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {formData.proofImage ? formData.proofImage.name : 'Pilih File Bukti Pembayaran'}
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Format: JPG/PNG, maksimal 5MB
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Success Message */}
              {success && (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">{success}</AlertDescription>
                </Alert>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={uploading}
              >
                {uploading ? 'Mengupload...' : 'Upload Bukti Pembayaran'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Important Notice */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-yellow-800 mb-2">
            <AlertTriangle className="w-4 h-4 inline mr-2" />
            Penting:
          </h3>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Pastikan jumlah transfer sesuai dengan harga paket</li>
            <li>• Upload bukti pembayaran yang jelas dan terbaca</li>
            <li>• Verifikasi pembayaran membutuhkan waktu 1x24 jam</li>
            <li>• Anda akan menerima notifikasi saat pembayaran diverifikasi</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-600">
          Memuat halaman pembayaran...
        </div>
      }
    >
      <PaymentPageContent />
    </Suspense>
  )
}
