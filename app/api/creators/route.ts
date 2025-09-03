import { NextRequest, NextResponse } from 'next/server'

// In a real application, this would connect to a database
// For now, we'll use in-memory storage
const creatorProfiles = new Map()

export async function POST(req: NextRequest) {
  const data = await req.json()
  
  if (!data.userId) {
    return NextResponse.json(
      { error: 'User ID is required' },
      { status: 400 }
    )
  }
  
  // Check if profile already exists
  const existingProfile = creatorProfiles.get(data.userId)
  
  if (existingProfile) {
    // Update existing profile
    const updatedProfile = {
      ...existingProfile,
      ...data,
      userId: existingProfile.userId, // Ensure user ID doesn't change
    }
    
    creatorProfiles.set(data.userId, updatedProfile)
    
    return NextResponse.json(updatedProfile)
  }
  
  // Create new profile
  const newProfile = {
    ...data,
    createdAt: data.createdAt || new Date(),
  }
  
  creatorProfiles.set(data.userId, newProfile)
  
  return NextResponse.json(newProfile)
}

