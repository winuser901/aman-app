'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, XCircle, Clock, ArrowLeft, Shield, AlertTriangle, RefreshCw } from 'lucide-react'

interface Subscription {
    id: string
    status: string
    startDate: string
    endDate: string
    plan: {
        id: string
        name: string
        description: string
        category: string
        price: number
    }
}

export default function SubscriptionPage() {
    const router = useRouter()
    const [subscription, setSubscription] = useState<Subscription | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem('token')
        if (!token) {
            router.push('/login')
            return
        }

        fetchSubscription(token)
    }, [])

    const fetchSubscription = async (token: string) => {
        setLoading(true)
        try {
            const response = await fetch('/api/subscriptions/me', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            if (response.ok) {
                const data = await response.json()
                if (data) {
                    setSubscription(data)
                } else {
                    setSubscription(null)
                }
            }
        } catch (error) {
            console.error('Error fetching subscription:', error)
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

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'ACTIVE':
                return 'bg-green-100 text-green-800'
            case 'PENDING':
                return 'bg-yellow-100 text-yellow-800'
            case 'INACTIVE':
                return 'bg-gray-100 text-gray-800'
            case 'EXPIRED':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case 'ACTIVE':
                return 'Aktif'
            case 'PENDING':
                return 'Menunggu Verifikasi'
            case 'INACTIVE':
                return 'Tidak Aktif'
            case 'EXPIRED':
                return 'Kadaluarsa'
            default:
                return status
        }
    }

    const getBenefits = (category: string) => {
        const benefits = {
            DATA_PRIBADI: [
                '✅ Panduan lengkap mengamankan data pribadi',
                '✅ Checklist keamanan data pribadi (15 item)',
                '✅ Tips backup dan recovery data',
                '✅ Panduan privasi media sosial',
                '✅ Edukasi phishing dan penipuan online'
            ],
            KEUANGAN: [
                '✅ Panduan keamanan transaksi online',
                '✅ Checklist keamanan mobile banking (12 item)',
                '✅ Tips aman berbelanja online',
                '✅ Panduan mengenali penipuan keuangan',
                '✅ Edukasi OTP dan verifikasi 2-langkah'
            ],
            SOSIAL_MEDIA: [
                '✅ Panduan keamanan akun media sosial',
                '✅ Checklist privasi WhatsApp/Instagram (10 item)',
                '✅ Tips mengenali akun palsu',
                '✅ Panduan password yang aman',
                '✅ Edukasi cyberbullying dan grooming'
            ],
            ALL_IN_ONE: [
                '✅ Semua manfaat Data Pribadi',
                '✅ Semua manfaat Keuangan',
                '✅ Semua manfaat Media Sosial',
                '✅ Bonus: Konsultasi keamanan personal',
                '✅ Akses prioritas ke fitur baru'
            ]
        }
        return benefits[category as keyof typeof benefits] || []
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 p-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Memuat status langganan...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Status Langganan
                        </h1>
                        <p className="text-gray-600">
                            Pantau status dan manfaat langganan Anda
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            onClick={() => fetchSubscription(localStorage.getItem('token') || '')}
                            disabled={loading}
                        >
                            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => router.push('/dashboard')}
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Kembali ke Dashboard
                        </Button>
                    </div>
                </div>

                {subscription ? (
                    <div className="space-y-6">
                        {/* Subscription Status Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Shield className="w-6 h-6 text-blue-600" />
                                    Status Langganan Anda
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="text-xl font-semibold mb-2">{subscription.plan.name}</h3>
                                        <p className="text-gray-600 mb-4">{subscription.plan.description}</p>
                                        <div className="space-y-2">
                                            <div className="flex justify-between">
                                                <span>Status:</span>
                                                <Badge className={getStatusColor(subscription.status)}>
                                                    {getStatusText(subscription.status)}
                                                </Badge>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Harga:</span>
                                                <span className="font-semibold">{formatPrice(subscription.plan.price)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Tanggal Mulai:</span>
                                                <span>{formatDate(subscription.startDate)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Tanggal Berakhir:</span>
                                                <span>{formatDate(subscription.endDate)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        {subscription.status === 'ACTIVE' ? (
                                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                                <div className="flex items-center mb-2">
                                                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                                    <span className="font-semibold text-green-800">Langganan Aktif</span>
                                                </div>
                                                <p className="text-sm text-green-700">
                                                    Selamat! Anda telah berhasil berlangganan paket {subscription.plan.name}.
                                                    Semua fitur keamanan digital sudah aktif untuk melindungi Anda.
                                                </p>
                                            </div>
                                        ) : subscription.status === 'PENDING' ? (
                                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                                <div className="flex items-center mb-2">
                                                    <Clock className="w-5 h-5 text-yellow-600 mr-2" />
                                                    <span className="font-semibold text-yellow-800">Menunggu Verifikasi</span>
                                                </div>
                                                <p className="text-sm text-yellow-700">
                                                    Pembayaran Anda sedang diverifikasi oleh admin. Biasanya memakan waktu 1-2 hari kerja.
                                                    Anda akan mendapat notifikasi setelah verifikasi selesai.
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                                <div className="flex items-center mb-2">
                                                    <XCircle className="w-5 h-5 text-red-600 mr-2" />
                                                    <span className="font-semibold text-red-800">Langganan Tidak Aktif</span>
                                                </div>
                                                <p className="text-sm text-red-700">
                                                    Langganan Anda tidak aktif. Silakan lakukan pembayaran ulang untuk mengaktifkan kembali.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Benefits Card */}
                        {subscription.status === 'ACTIVE' && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <CheckCircle className="w-6 h-6 text-green-600" />
                                        Manfaat yang Anda Dapatkan
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-3">
                                        {getBenefits(subscription.plan.category).map((benefit, index) => (
                                            <div key={index} className="flex items-center p-3 bg-green-50 rounded-lg">
                                                <span className="text-green-700">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <h4 className="font-semibold text-blue-800 mb-2">💡 Tips Penggunaan:</h4>
                                        <ul className="text-sm text-blue-700 space-y-1">
                                            <li>• Kunjungi halaman Dashboard untuk melihat skor keamanan Anda</li>
                                            <li>• Lakukan checklist keamanan secara berkala</li>
                                            <li>• Update aplikasi dan sistem Anda secara rutin</li>
                                            <li>• Jika ada pertanyaan, hubungi support kami</li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Security Score Preview */}
                        {subscription.status === 'ACTIVE' && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Pratinjau Skor Keamanan</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-center">
                                        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mb-4">
                                            <span className="text-2xl font-bold text-white">75</span>
                                        </div>
                                        <h3 className="text-lg font-semibold mb-2">Skor Keamanan Anda: 75/100</h3>
                                        <p className="text-gray-600 mb-4">
                                            Skor ini berdasarkan checklist keamanan yang telah Anda lengkapi.
                                            Tingkatkan skor Anda dengan menyelesaikan lebih banyak item keamanan.
                                        </p>
                                        <Button onClick={() => router.push('/dashboard')}>
                                            Lihat Detail di Dashboard
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                ) : (
                    /* No Subscription */
                    <Card>
                        <CardContent className="p-8 text-center">
                            <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Belum Berlangganan</h3>
                            <p className="text-gray-600 mb-6">
                                Anda belum memiliki langganan aktif. Mulai lindungi diri Anda dari ancaman digital
                                dengan berlangganan salah satu paket kami.
                            </p>
                            <Button onClick={() => router.push('/plans')} className="bg-blue-600 hover:bg-blue-700">
                                Lihat Paket Langganan
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    )
}
