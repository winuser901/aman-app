import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

// Middleware to verify admin token
function verifyAdminToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }

  const token = authHeader.substring(7)
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any
    if (decoded.role !== 'ADMIN') {
      return null
    }
    return decoded
  } catch (error) {
    return null
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const decoded = verifyAdminToken(request)
    if (!decoded) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { id: paymentId } = await params
    const { action, reason } = await request.json()

    // Get payment details
    const payment = await db.payment.findUnique({
      where: { id: paymentId },
      include: {
        user: true,
        plan: true
      }
    })

    if (!payment) {
      return NextResponse.json(
        { error: 'Pembayaran tidak ditemukan' },
        { status: 404 }
      )
    }

    if (action === 'verify') {
      // Update payment status
      await db.payment.update({
        where: { id: paymentId },
        data: {
          status: 'VERIFIED',
          verifiedAt: new Date(),
          verifiedByAdminId: decoded.userId
        }
      })

      // Update user subscription
      const existingSubscription = await db.userSubscription.findFirst({
        where: {
          userId: payment.userId,
          planId: payment.planId
        }
      })

      const startDate = new Date()
      const endDate = new Date()
      endDate.setMonth(endDate.getMonth() + 1) // Add 1 month

      if (existingSubscription) {
        await db.userSubscription.update({
          where: { id: existingSubscription.id },
          data: {
            status: 'ACTIVE',
            startDate,
            endDate
          }
        })
      } else {
        await db.userSubscription.create({
          data: {
            userId: payment.userId,
            planId: payment.planId,
            status: 'ACTIVE',
            startDate,
            endDate
          }
        })
      }

      return NextResponse.json({
        message: 'Pembayaran berhasil diverifikasi',
        paymentId
      })

    } else if (action === 'reject') {
      // Update payment status
      await db.payment.update({
        where: { id: paymentId },
        data: {
          status: 'REJECTED',
          verifiedAt: new Date(),
          verifiedByAdminId: decoded.userId
        }
      })

      // Update user subscription
      const existingSubscription = await db.userSubscription.findFirst({
        where: {
          userId: payment.userId,
          planId: payment.planId
        }
      })

      if (existingSubscription) {
        await db.userSubscription.update({
          where: { id: existingSubscription.id },
          data: {
            status: 'INACTIVE'
          }
        })
      }

      return NextResponse.json({
        message: 'Pembayaran ditolak',
        paymentId,
        reason
      })
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Error processing payment:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
