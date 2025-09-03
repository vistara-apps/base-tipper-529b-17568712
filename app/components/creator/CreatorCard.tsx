'use client'

import { useState } from 'react'
import { Card, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { ProgressBar } from '../ui/ProgressBar'
import { User, CreatorProfile } from '@/app/models'
import { TipModal } from '../tipper/TipModal'

interface CreatorCardProps {
  user: User
  profile: CreatorProfile | null
  farcasterProfile: any
  goalProgress: number
  variant?: 'default' | 'withGoal'
}

export function CreatorCard({
  user,
  profile,
  farcasterProfile,
  goalProgress,
  variant = 'default',
}: CreatorCardProps) {
  const [showTipModal, setShowTipModal] = useState(false)
  
  const displayName = farcasterProfile?.profileDisplayName || 'Creator'
  const username = farcasterProfile?.profileName || user.farcasterId
  const profileImage = farcasterProfile?.profileImage || '/images/default-avatar.svg'
  const bio = profile?.bio || farcasterProfile?.profileBio || 'No bio available'
  
  const creator = {
    id: user.farcasterId,
    name: displayName,
    username,
    walletAddress: user.baseWalletAddress || '',
    profileImage,
  }

  return (
    <>
      <Card className="w-full overflow-hidden">
        <div className="aspect-video bg-gradient-to-b from-primary/20 to-background" />
        
        <CardContent className="pt-6 relative">
          <div className="absolute -top-12 left-6">
            <img
              src={profileImage}
              alt={displayName}
              className="h-24 w-24 rounded-full border-4 border-background object-cover"
            />
          </div>
          
          <div className="ml-32">
            <h3 className="text-xl font-bold">{displayName}</h3>
            <p className="text-sm text-muted-foreground">@{username}</p>
          </div>
          
          <div className="mt-4">
            <p className="text-sm text-muted-foreground">{bio}</p>
          </div>
          
          {variant === 'withGoal' && profile?.tippingGoal && (
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>{profile.tippingGoal}</span>
                {profile.tippingGoalAmount && (
                  <span>
                    {(goalProgress / 100 * profile.tippingGoalAmount).toFixed(2)}/{profile.tippingGoalAmount} USDC
                  </span>
                )}
              </div>
              <ProgressBar value={goalProgress} variant="green" />
            </div>
          )}
          
          <div className="mt-6">
            <Button
              onClick={() => setShowTipModal(true)}
              className="w-full"
            >
              Tip Creator
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {showTipModal && (
        <TipModal
          creator={creator}
          onClose={() => setShowTipModal(false)}
        />
      )}
    </>
  )
}

