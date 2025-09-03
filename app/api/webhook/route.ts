import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    
    // Handle Farcaster Frame actions
    if (body.untrustedData && body.untrustedData.buttonIndex) {
      const { buttonIndex, fid, castId } = body.untrustedData
      
      // Process the button click based on buttonIndex
      // 1: Connect Wallet
      // 2: Tip Creator
      // 3: View Profile
      // etc.
      
      // For now, we'll just return a simple response
      return NextResponse.json({
        message: `Button ${buttonIndex} clicked by FID ${fid}`,
      })
    }
    
    return NextResponse.json({
      message: 'Webhook received',
      data: body,
    })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Base Tipper API is running',
  })
}

