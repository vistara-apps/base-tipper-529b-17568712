import { NextRequest, NextResponse } from 'next/server'

// In a real application, this would connect to a database
// For now, we'll use in-memory storage
const users = new Map()

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id
  
  // Get user from database
  const user = users.get(id)
  
  if (!user) {
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    )
  }
  
  return NextResponse.json(user)
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id
  const data = await req.json()
  
  // Get existing user
  const existingUser = users.get(id)
  
  if (!existingUser) {
    return NextResponse.json(
      { error: 'User not found' },
      { status: 404 }
    )
  }
  
  // Update user
  const updatedUser = {
    ...existingUser,
    ...data,
    farcasterId: id, // Ensure ID doesn't change
  }
  
  users.set(id, updatedUser)
  
  return NextResponse.json(updatedUser)
}

