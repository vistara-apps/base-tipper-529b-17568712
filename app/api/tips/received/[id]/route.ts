import { NextRequest, NextResponse } from 'next/server'

// In a real application, this would connect to a database
// For now, we'll use in-memory storage
const tipsByReceiver = new Map()

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id
  
  // Get tips received by user
  const tips = tipsByReceiver.get(id) || []
  
  return NextResponse.json(tips)
}

