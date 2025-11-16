import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import jwt from 'jsonwebtoken'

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

export async function GET(request: NextRequest) {
  try {
    const decoded = verifyToken(request)
    if (!decoded) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get user's checklist statuses
    const userChecklistStatuses = await db.userChecklistStatus.findMany({
      where: {
        userId: decoded.userId
      },
      include: {
        checklistItem: true
      }
    })

    // Calculate security score based on completed items
    const totalItems = userChecklistStatuses.length
    const completedItems = userChecklistStatuses.filter(status => status.status === 'DONE').length
    
    // Base score calculation
    let score = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 50

    // Get user's subscription to determine available features
    const subscription = await db.userSubscription.findFirst({
      where: {
        userId: decoded.userId,
        status: 'ACTIVE'
      },
      include: {
        plan: true
      }
    })

    // Adjust score based on subscription level
    if (!subscription) {
      score = Math.max(score - 20, 0) // Penalty for no subscription
    }

    // Determine security level
    let level: 'DANGEROUS' | 'WARNING' | 'SAFE'
    if (score < 40) {
      level = 'DANGEROUS'
    } else if (score < 70) {
      level = 'WARNING'
    } else {
      level = 'SAFE'
    }

    // Generate recommendations based on incomplete items
    const recommendations = []
    const incompleteItems = userChecklistStatuses.filter(status => status.status !== 'DONE')
    
    // Get top 3 most critical incomplete items
    const criticalItems = incompleteItems
      .filter(item => item.checklistItem.difficultyLevel === 'MUDAH')
      .slice(0, 3)

    for (const item of criticalItems) {
      recommendations.push(`Selesaikan: ${item.checklistItem.title}`)
    }

    // Add general recommendations if no specific ones
    if (recommendations.length === 0) {
      if (score < 40) {
        recommendations.push('Segera aktifkan langganan untuk perlindungan penuh')
        recommendations.push('Periksa pengaturan keamanan perangkat Anda')
        recommendations.push('Pelajari cara mengenali penipuan digital')
      } else if (score < 70) {
        recommendations.push('Lengkapi checklist keamanan yang tersisa')
        recommendations.push('Perbarui password akun-akun penting')
      } else {
        recommendations.push('Pertahankan kebiasaan baik dalam keamanan digital')
        recommendations.push('Selalu waspada terhadap link mencurigakan')
      }
    }

    return NextResponse.json({
      score,
      level,
      recommendations
    })

  } catch (error) {
    console.error('Error calculating security score:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}