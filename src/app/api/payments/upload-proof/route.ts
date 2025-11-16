import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import jwt from 'jsonwebtoken'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

// Middleware to verify JWT token
function verifyToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }

  const token = authHeader.substring(7)
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any
    return decoded
  } catch (error) {
    return null
  }
}

export async function POST(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    if (!decoded) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const planId = formData.get('planId') as string
    const amount = parseInt(formData.get('amount') as string)
    const paymentMethod = formData.get('paymentMethod') as string
    const paymentDate = formData.get('paymentDate') as string
    const proofImage = formData.get('proofImage') as File

    // Validate input
    if (!planId || !amount || !paymentMethod || !paymentDate || !proofImage) {
      return NextResponse.json(
        { error: 'Semua field harus diisi' },
        { status: 400 }
      )
    }

    // Validate file
    if (!proofImage.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'File harus berupa gambar' },
        { status: 400 }
      )
    }

    if (proofImage.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'Ukuran file maksimal 5MB' },
        { status: 400 }
      )
    }

    // Create uploads directory if it doesn't exist
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'payments')
    try {
      await mkdir(uploadsDir, { recursive: true })
    } catch (error) {
      // Directory might already exist
    }

    // Generate unique filename
    const timestamp = Date.now()
    const filename = `${decoded.userId}_${timestamp}_${proofImage.name}`
    const filepath = path.join(uploadsDir, filename)

    // Save file
    const bytes = await proofImage.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filepath, buffer)

    // Create payment record
    const payment = await db.payment.create({
      data: {
        userId: decoded.userId,
        planId,
        amount,
        paymentMethod,
        proofImageUrl: `/uploads/payments/${filename}`,
        status: 'PENDING_VERIFICATION'
      }
    })

    // Create/update user subscription
    const existingSubscription = await db.userSubscription.findFirst({
      where: {
        userId: decoded.userId,
        planId
      }
    })

    if (existingSubscription) {
      await db.userSubscription.update({
        where: { id: existingSubscription.id },
        data: {
          status: 'PENDING'
        }
      })
    } else {
      await db.userSubscription.create({
        data: {
          userId: decoded.userId,
          planId,
          status: 'PENDING'
        }
      })
    }

    return NextResponse.json({
      message: 'Bukti pembayaran berhasil diupload',
      payment
    })

  } catch (error) {
    console.error('Error uploading payment proof:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}