'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Shield, Lock, CreditCard, MessageSquare, CheckCircle, AlertTriangle, Eye, EyeOff } from 'lucide-react'

interface Guide {
    id: string
    title: string
    category: string
    content: string
    difficulty: string
    isActive: boolean
}

export default function GuidesPage() {
    const router = useRouter()
    const [guides, setGuides] = useState<Guide[]>([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('all')

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem('token')
        if (!token) {
            router.push('/login')
            return
        }

        fetchGuides(token)
    }, [])

    const fetchGuides = async (token: string) => {
        try {
            // For now, we'll use static guides since we don't have a guides API
            const staticGuides: Guide[] = [
                {
                    id: '1',
                    title: 'Cara Mengamankan Password yang Kuat',
                    category: 'DATA_PRIBADI',
                    content: `Password yang kuat adalah fondasi keamanan digital Anda. Berikut panduan lengkap:

1. **Panjang Minimal 12 Karakter**
   - Gunakan kombinasi huruf besar, kecil, angka, dan simbol
   - Contoh: "Pa$$w0rdS3cure2024!"

2. **Jangan Gunakan Informasi Pribadi**
   - ❌ Tanggal lahir, nama anak, alamat
   - ✅ Kata acak yang tidak berarti

3. **Gunakan Password Manager**
   - LastPass, Bitwarden, atau 1Password
   - Generate password otomatis yang kuat

4. **Aktifkan 2-Factor Authentication (2FA)**
   - Tambahkan lapisan keamanan ekstra
   - Gunakan app authenticator seperti Google Authenticator

5. **Ganti Password Secara Berkala**
   - Setiap 3-6 bulan sekali
   - Segera ganti jika ada kecurigaan bocor`,
                    difficulty: 'MUDAH',
                    isActive: true
                },
                {
                    id: '2',
                    title: 'Mengenali dan Menghindari Phishing',
                    category: 'DATA_PRIBADI',
                    content: `Phishing adalah teknik penipuan online yang paling umum. Pelajari cara mengenalinya:

**Tanda-tanda Email Phishing:**
- Pengirim email mencurigakan (bukan domain resmi)
- Ada kesalahan ejaan atau grammar
- Meminta data pribadi atau password
- Link yang mengarah ke domain berbeda
- Lampiran yang tidak diharapkan

**Cara Verifikasi Email:**
1. Hover mouse di atas link (jangan klik!)
2. Periksa URL tujuan
3. Hubungi pengirim melalui channel resmi
4. Jangan pernah berikan password via email

**Jenis Phishing Umum:**
- Email banking palsu
- Link WhatsApp/Instagram palsu
- SMS penipuan (smishing)
- Panggilan telepon (vishing)

**Tips Aman:**
- Install antivirus terpercaya
- Update browser dan sistem operasi
- Gunakan VPN di WiFi publik
- Verifikasi 2 kali sebelum transfer uang`,
                    difficulty: 'SEDANG',
                    isActive: true
                },
                {
                    id: '3',
                    title: 'Keamanan Mobile Banking',
                    category: 'KEUANGAN',
                    content: `Mobile banking memudahkan transaksi, tapi juga berisiko. Ikuti panduan ini:

**Sebelum Install Aplikasi:**
- Download hanya dari App Store resmi
- Periksa rating dan ulasan aplikasi
- Verifikasi developer aplikasi

**Pengaturan Aplikasi:**
1. **Aktifkan PIN Aplikasi**
   - Berbeda dengan PIN ATM
   - Minimal 6 digit

2. **Biometric Authentication**
   - Fingerprint atau Face ID
   - Lebih aman dari PIN

3. **Notifikasi Transaksi**
   - Aktifkan semua notifikasi
   - Monitor transaksi real-time

**Saat Bertransaksi:**
- Pastikan koneksi internet aman
- Jangan gunakan WiFi publik
- Verifikasi detail penerima 2x
- Simpan bukti transaksi

**Bahaya Umum:**
- Malware banking trojan
- Fake banking apps
- SIM card swapping
- Shoulder surfing

**Recovery Plan:**
- Simpan nomor darurat bank
- Backup data penting
- Siapkan dana emergency`,
                    difficulty: 'SEDANG',
                    isActive: true
                },
                {
                    id: '4',
                    title: 'Privasi Media Sosial',
                    category: 'SOSIAL_MEDIA',
                    content: `Media sosial adalah jendela dunia digital Anda. Lindungi privasi dengan baik:

**Pengaturan Privasi Instagram/Facebook:**
1. **Akun Private**
   - Set postingan hanya untuk followers
   - Kontrol siapa yang bisa kirim DM

2. **Tag dan Lokasi**
   - Non-aktifkan tag otomatis
   - Jangan bagikan lokasi real-time

3. **Data yang Dibagikan**
   - Minimalkan informasi pribadi
   - Jangan posting nomor HP/email

**Keamanan Akun:**
- Password unik dan kuat
- Aktifkan 2FA
- Login alert aktif
- Logout dari device yang tidak dikenal

**Bahaya Media Sosial:**
- Cyberstalking
- Identity theft
- Online harassment
- Fake friend requests

**Tips Aman:**
- Gunakan username yang tidak personal
- Jangan accept friend request dari orang tidak dikenal
- Laporkan akun mencurigakan
- Backup foto penting secara offline

**Untuk Orang Tua:**
- Monitor aktivitas anak
- Edukasi tentang stranger danger online
- Set batasan waktu penggunaan
- Diskusi terbuka tentang online safety`,
                    difficulty: 'MUDAH',
                    isActive: true
                },
                {
                    id: '5',
                    title: 'Backup Data yang Aman',
                    category: 'DATA_PRIBADI',
                    content: `Backup data adalah asuransi digital Anda. Jangan sampai kehilangan data penting:

**Apa yang Perlu Di-backup:**
- Foto keluarga dan kenangan
- Dokumen penting (KTP, KK, ijazah)
- Kontak dan pesan penting
- Data keuangan (bukan password!)

**Metode Backup:**
1. **Cloud Storage**
   - Google Drive, iCloud, OneDrive
   - Otomatis dan mudah akses
   - Enkripsi data di transit

2. **External Hard Drive**
   - USB Drive atau External HDD
   - Kontrol penuh atas data
   - Lebih aman dari cyber attack

3. **NAS (Network Attached Storage)**
   - Untuk pengguna advanced
   - Backup otomatis multiple device

**Prinsip 3-2-1 Backup:**
- 3 salinan data
- 2 media berbeda
- 1 salinan offsite (cloud)

**Keamanan Backup:**
- Enkripsi file backup
- Password protect cloud storage
- Simpan external drive di tempat aman
- Test restore backup secara berkala

**Jadwal Backup:**
- Foto/video: Setiap hari
- Dokumen: Setiap minggu
- Sistem lengkap: Setiap bulan

**Tips Recovery:**
- Simpan recovery key di tempat aman
- Test backup bisa di-restore
- Update backup setelah perubahan besar`,
                    difficulty: 'MUDAH',
                    isActive: true
                }
            ]

            setGuides(staticGuides)
        } catch (error) {
            console.error('Error fetching guides:', error)
        } finally {
            setLoading(false)
        }
    }

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'DATA_PRIBADI':
                return <Shield className="w-5 h-5 text-blue-600" />
            case 'KEUANGAN':
                return <CreditCard className="w-5 h-5 text-green-600" />
            case 'SOSIAL_MEDIA':
                return <MessageSquare className="w-5 h-5 text-purple-600" />
            default:
                return <Shield className="w-5 h-5 text-gray-600" />
        }
    }

    const getCategoryName = (category: string) => {
        switch (category) {
            case 'DATA_PRIBADI':
                return 'Data Pribadi'
            case 'KEUANGAN':
                return 'Keuangan'
            case 'SOSIAL_MEDIA':
                return 'Media Sosial'
            default:
                return category
        }
    }

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'MUDAH':
                return 'bg-green-100 text-green-800'
            case 'SEDANG':
                return 'bg-yellow-100 text-yellow-800'
            case 'SULIT':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    const filteredGuides = activeTab === 'all'
        ? guides
        : guides.filter(guide => guide.category === activeTab)

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 p-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Memuat panduan keamanan...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Panduan Keamanan Digital
                        </h1>
                        <p className="text-gray-600">
                            Pelajari cara melindungi diri dari ancaman digital
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={() => router.push('/dashboard')}
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Kembali ke Dashboard
                    </Button>
                </div>

                {/* Category Tabs */}
                <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="all">Semua Panduan</TabsTrigger>
                        <TabsTrigger value="DATA_PRIBADI">Data Pribadi</TabsTrigger>
                        <TabsTrigger value="KEUANGAN">Keuangan</TabsTrigger>
                        <TabsTrigger value="SOSIAL_MEDIA">Media Sosial</TabsTrigger>
                    </TabsList>

                    <TabsContent value={activeTab} className="mt-6">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredGuides.map((guide) => (
                                <Card key={guide.id} className="hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-2">
                                                {getCategoryIcon(guide.category)}
                                                <Badge variant="outline" className="text-xs">
                                                    {getCategoryName(guide.category)}
                                                </Badge>
                                            </div>
                                            <Badge className={getDifficultyColor(guide.difficulty)}>
                                                {guide.difficulty}
                                            </Badge>
                                        </div>
                                        <CardTitle className="text-lg">{guide.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-sm text-gray-600 mb-4 line-clamp-3">
                                            {guide.content.substring(0, 150)}...
                                        </div>
                                        <GuideModal guide={guide} />
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>

                {/* Important Notice */}
                <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="w-6 h-6 text-blue-600 mt-1" />
                        <div>
                            <h3 className="font-semibold text-blue-800 mb-2">Penting untuk Diketahui</h3>
                            <ul className="text-sm text-blue-700 space-y-1">
                                <li>• Panduan ini membantu mengurangi risiko, bukan menjamin 100% aman</li>
                                <li>• Selalu update software dan aplikasi Anda</li>
                                <li>• Jika mengalami penipuan, segera laporkan ke pihak berwajib</li>
                                <li>• Edukasi diri secara berkala tentang tren keamanan terbaru</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Guide Modal Component
function GuideModal({ guide }: { guide: Guide }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <Button
                onClick={() => setIsOpen(true)}
                className="w-full"
                variant="outline"
            >
                <Eye className="w-4 h-4 mr-2" />
                Baca Panduan
            </Button>

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Badge variant="outline">
                                            {guide.category}
                                        </Badge>
                                        <Badge className={guide.difficulty === 'MUDAH' ? 'bg-green-100 text-green-800' :
                                            guide.difficulty === 'SEDANG' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'}>
                                            {guide.difficulty}
                                        </Badge>
                                    </div>
                                    <h2 className="text-2xl font-bold">{guide.title}</h2>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <EyeOff className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="prose prose-sm max-w-none">
                                {guide.content.split('\n').map((paragraph, index) => (
                                    <p key={index} className="mb-4 whitespace-pre-line">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>

                            <div className="mt-6 pt-4 border-t">
                                <Button onClick={() => setIsOpen(false)} className="w-full">
                                    Tutup Panduan
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
