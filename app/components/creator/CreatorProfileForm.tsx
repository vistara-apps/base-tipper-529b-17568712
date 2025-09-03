'use client'

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { CreatorProfile } from '@/app/models'

interface CreatorProfileFormProps {
  profile: CreatorProfile | null
  onSave: (profile: Partial<CreatorProfile>) => Promise<CreatorProfile | null>
}

export function CreatorProfileForm({ profile, onSave }: CreatorProfileFormProps) {
  const [bio, setBio] = useState(profile?.bio || '')
  const [tippingGoal, setTippingGoal] = useState(profile?.tippingGoal || '')
  const [tippingGoalAmount, setTippingGoalAmount] = useState(
    profile?.tippingGoalAmount?.toString() || ''
  )
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    setLoading(true)
    setSuccess(false)
    
    const updatedProfile: Partial<CreatorProfile> = {
      bio,
      tippingGoal: tippingGoal || undefined,
      tippingGoalAmount: tippingGoalAmount ? parseFloat(tippingGoalAmount) : undefined,
    }
    
    const result = await onSave(updatedProfile)
    
    setLoading(false)
    
    if (result) {
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Edit Creator Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="bio" className="text-sm font-medium">
              Bio
            </label>
            <textarea
              id="bio"
              className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm"
              placeholder="Tell people about yourself..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="tippingGoal" className="text-sm font-medium">
              Tipping Goal (optional)
            </label>
            <Input
              id="tippingGoal"
              placeholder="e.g., Fund my next project"
              value={tippingGoal}
              onChange={(e) => setTippingGoal(e.target.value)}
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="tippingGoalAmount" className="text-sm font-medium">
              Goal Amount in USDC (optional)
            </label>
            <Input
              id="tippingGoalAmount"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g., 100"
              value={tippingGoalAmount}
              onChange={(e) => setTippingGoalAmount(e.target.value)}
            />
          </div>
          
          <Button
            type="submit"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Profile'}
          </Button>
          
          {success && (
            <p className="text-center text-green-500">
              Profile saved successfully!
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}

