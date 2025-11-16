'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Shield, AlertTriangle, CheckCircle, ArrowRight, User } from 'lucide-react'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      icon: <AlertTriangle className="w-16 h-16 text-red-500" />,
      title: "Bahaya Penipuan Digital",
      content: "Setiap hari, banyak orang tua Indonesia menjadi korban penipuan online. Mulai dari link palsu, WhatsApp palsu, hingga permintaan kode OTP.",
      bgColor: "bg-red-50"
    },
    {
      icon: <Shield className="w-16 h-16 text-blue-500" />,
      title: "Contoh Modus Penipuan",
      content: "\"Pak Budi, ini dari bank. Ada transaksi mencurigakan, tolong kirim kode OTP untuk verifikasi.\" - INI PENIPUAN!",
      bgColor: "bg-blue-50"
    },
    {
      icon: <CheckCircle className="w-16 h-16 text-green-500" />,
      title: "Kami Membantu, Bukan Menjamin 100%",
      content: "Tidak ada aplikasi yang bisa menjamin 100% bebas penipuan. Kami membantu Anda mengenali bahaya dan mengurangi risiko.",
      bgColor: "bg-green-50"
    }
  ]

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToLogin = () => {
    window.location.href = '/login'
  }

  const goToRegister = () => {
    window.location.href = '/register'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center py-8">
          <div className="flex justify-center mb-4">
            <Shield className="w-20 h-20 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Aman Digital
          </h1>
          <p className="text-lg text-gray-600">
            Perlindungan Digital untuk Keluarga Indonesia
          </p>
        </div>

        {/* Onboarding Slides */}
        <Card className="mb-8 overflow-hidden">
          <CardContent className={`p-8 ${slides[currentSlide].bgColor}`}>
            <div className="text-center">
              <div className="flex justify-center mb-6">
                {slides[currentSlide].icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {slides[currentSlide].title}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
                {slides[currentSlide].content}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Slide Navigation */}
        <div className="flex justify-center items-center gap-4 mb-8">
          <Button
            variant="outline"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="px-6 py-3"
          >
            ← Kembali
          </Button>
          
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {currentSlide < slides.length - 1 ? (
            <Button
              onClick={nextSlide}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700"
            >
              Lanjut <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={goToRegister}
              className="px-6 py-3 bg-green-600 hover:bg-green-700"
            >
              Mulai Sekarang <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={goToLogin}>
            <CardContent className="p-6 text-center">
              <User className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Sudah Punya Akun?</h3>
              <p className="text-gray-600 mb-4">Masuk untuk melanjutkan perlindungan digital Anda</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Masuk
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={goToRegister}>
            <CardContent className="p-6 text-center">
              <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Baru di Aman Digital?</h3>
              <p className="text-gray-600 mb-4">Daftar sekarang untuk mulai melindungi diri Anda</p>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Daftar Sekarang
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Important Notice */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800 text-center">
            <strong>Penting:</strong> Aplikasi ini membantu mengurangi risiko penipuan digital, 
            tetapi tidak bisa menjamin keamanan 100%. Selalu waspada terhadap permintaan data pribadi dan kode OTP.
          </p>
        </div>
      </div>
    </div>
  )
}