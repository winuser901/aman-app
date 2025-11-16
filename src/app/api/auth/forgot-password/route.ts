import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    // Validate input
    if (!email) {
      return NextResponse.json(
        { error: 'Email harus diisi' },
        { status: 400 }
      )
    }

    // Check if user exists
    const user = await db.user.findUnique({
      where: { email }
    })

    // Always return success to prevent email enumeration attacks
    if (!user) {
      return NextResponse.json({
        message: 'Jika email terdaftar, link reset password akan dikirim'
      })
    }

    // In a real application, you would:
    // 1. Generate a reset token
    // 2. Save it to the database with expiry
    // 3. Send an email with the reset link
    // For now, we'll just return success
    
    console.log(`Password reset requested for email: ${email}`)

    return NextResponse.json({
      message: 'Link reset password telah dikirim ke email Anda'
    })

  } catch (error) {
    console.error('Forgot password error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}