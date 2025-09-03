import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

// In a real application, this would connect to a database
// For now, we'll use in-memory storage
const users = new Map()

export async function POST(req: NextRequest) {
  const data = await req.json()
  
  if (!data.farcasterId) {
    return NextResponse.json(
      { error: 'Farcaster ID is required' },
      { status: 400 }
    )
  }
  
  // Check if user already exists
  const existingUser = users.get(data.farcasterId)
  
  if (existingUser) {
    // Update existing user
    const updatedUser = {
      ...existingUser,
      ...data,
      farcasterId: existingUser.farcasterId, // Ensure ID doesn't change
    }
    
    users.set(data.farcasterId, updatedUser)
    
    return NextResponse.json(updatedUser)
  }
  
  // Create new user
  const newUser = {
    ...data,
    createdAt: data.createdAt || new Date(),
  }
  
  users.set(data.farcasterId, newUser)
  
  return NextResponse.json(newUser)
}

