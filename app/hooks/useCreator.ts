'use client'

import { useState, useEffect } from 'react'
import { useAuth } from './useAuth'
import { CreatorProfile, Tip } from '../models'

export function useCreator() {
  const { user, isAuthenticated } = useAuth()
  const [creatorProfile, setCreatorProfile] = useState<CreatorProfile | null>(null)
  const [tipsReceived, setTipsReceived] = useState<Tip[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated || !user) {
      setCreatorProfile(null)
      setTipsReceived([])
      setLoading(false)
      return
    }
    
    const fetchCreatorData = async () => {
      try {
        setLoading(true)
        
        // Fetch creator profile
        const profileResponse = await fetch(`/api/creators/${user.farcasterId}`)
        
        if (profileResponse.ok) {
          const profileData = await profileResponse.json()
          setCreatorProfile(profileData)
        } else {
          // Profile doesn't exist, create default
          setCreatorProfile(null)
        }
        
        // Fetch tips received
        const tipsResponse = await fetch(`/api/tips/received/${user.farcasterId}`)
        
        if (tipsResponse.ok) {
          const tipsData = await tipsResponse.json()
          setTipsReceived(tipsData)
        }
        
        setLoading(false)
      } catch (error) {
        console.error('Error fetching creator data:', error)
        setLoading(false)
      }
    }
    
    fetchCreatorData()
  }, [isAuthenticated, user])

  const updateCreatorProfile = async (profileData: Partial<CreatorProfile>) => {
    if (!user) return null
    
    try {
      const data = {
        ...profileData,
        userId: user.farcasterId,
      }
      
      const response = await fetch('/api/creators', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      if (response.ok) {
        const updatedProfile = await response.json()
        setCreatorProfile(updatedProfile)
        return updatedProfile
      }
      
      return null
    } catch (error) {
      console.error('Error updating creator profile:', error)
      return null
    }
  }

  const calculateGoalProgress = () => {
    if (!creatorProfile || !creatorProfile.tippingGoalAmount) {
      return 0
    }
    
    // Calculate total tips received
    const totalTips = tipsReceived.reduce((sum, tip) => sum + tip.amount, 0)
    
    // Calculate progress percentage
    const progress = (totalTips / creatorProfile.tippingGoalAmount) * 100
    
    // Cap at 100%
    return Math.min(progress, 100)
  }

  return {
    creatorProfile,
    tipsReceived,
    loading,
    updateCreatorProfile,
    calculateGoalProgress,
  }
}

