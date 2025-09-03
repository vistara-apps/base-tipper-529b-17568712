import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

// In a real application, this would connect to a database
// For now, we'll use in-memory storage
const tips = new Map()
const tipsByReceiver = new Map()
const tipsBySender = new Map()

export async function POST(req: NextRequest) {
  const data = await req.json()
  
  if (!data.senderId || !data.receiverId || !data.amount || !data.transactionHash) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400 }
    )
  }
  
  // Create new tip
  const tipId = uuidv4()
  const newTip = {
    id: tipId,
    ...data,
    timestamp: data.timestamp || new Date(),
  }
  
  // Store tip
  tips.set(tipId, newTip)
  
  // Add to receiver's tips
  if (!tipsByReceiver.has(data.receiverId)) {
    tipsByReceiver.set(data.receiverId, [])
  }
  tipsByReceiver.get(data.receiverId).push(newTip)
  
  // Add to sender's tips
  if (!tipsBySender.has(data.senderId)) {
    tipsBySender.set(data.senderId, [])
  }
  tipsBySender.get(data.senderId).push(newTip)
  
  return NextResponse.json(newTip)
}

