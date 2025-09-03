import { NextRequest, NextResponse } from 'next/server'

// In a real application, this would connect to a database
// For now, we'll use in-memory storage
const creatorProfiles = new Map()

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id
  
  // Get creator profile from database
  const profile = creatorProfiles.get(id)
  
  if (!profile) {
    return NextResponse.json(
      { error: 'Creator profile not found' },
      { status: 404 }
    )
  }
  
  return NextResponse.json(profile)
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id
  const data = await req.json()
  
  // Get existing profile
  const existingProfile = creatorProfiles.get(id)
  
  if (!existingProfile) {
    return NextResponse.json(
      { error: 'Creator profile not found' },
      { status: 404 }
    )
  }
  
  // Update profile
  const updatedProfile = {
    ...existingProfile,
    ...data,
    userId: id, // Ensure user ID doesn't change
  }
  
  creatorProfiles.set(id, updatedProfile)
  
  return NextResponse.json(updatedProfile)
}

