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

    // Get all active checklist items
    const checklistItems = await db.securityChecklistItem.findMany({
      where: {
        isActive: true
      },
      orderBy: [
        { category: 'asc' },
        { difficultyLevel: 'asc' }
      ]
    })

    // Get user's checklist statuses
    const userChecklistStatuses = await db.userChecklistStatus.findMany({
      where: {
        userId: decoded.userId
      }
    })

    // Create a map for quick lookup
    const statusMap = new Map()
    userChecklistStatuses.forEach(status => {
      statusMap.set(status.checklistItemId, status)
    })

    // Combine checklist items with user statuses
    const itemsWithStatus = checklistItems.map(item => ({
      id: item.id,
      category: item.category,
      title: item.title,
      description: item.description,
      difficultyLevel: item.difficultyLevel,
      userStatus: statusMap.get(item.id) || null
    }))

    return NextResponse.json(itemsWithStatus)

  } catch (error) {
    console.error('Error fetching checklist:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}