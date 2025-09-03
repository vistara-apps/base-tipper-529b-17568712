'use client'

import { useState, useEffect } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { User, FarcasterProfile } from '../models'

export function useAuth() {
  const { user: privyUser, authenticated, ready } = usePrivy()
  const [user, setUser] = useState<User | null>(null)
  const [farcasterProfile, setFarcasterProfile] = useState<FarcasterProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!ready) return
    
    const fetchUserData = async () => {
      if (!authenticated || !privyUser) {
        setUser(null)
        setFarcasterProfile(null)
        setLoading(false)
        return
      }
      
      try {
        setLoading(true)
        
        // Get Farcaster ID if available
        const farcasterAccount = privyUser.linkedAccounts.find(
          (account) => account.type === 'farcaster'
        )
        
        if (!farcasterAccount) {
          setLoading(false)
          return
        }
        
        const farcasterId = farcasterAccount.id
        
        // Get wallet address if available
        const walletAccount = privyUser.linkedAccounts.find(
          (account) => account.type === 'wallet'
        )
        
        const baseWalletAddress = walletAccount?.address
        
        // Fetch user from API
        const response = await fetch(`/api/users/${farcasterId}`)
        
        if (response.ok) {
          // User exists, update with latest data
          const userData = await response.json()
          setUser(userData)
        } else {
          // User doesn't exist, create new user
          const newUser: Partial<User> = {
            farcasterId,
            baseWalletAddress,
            createdAt: new Date(),
          }
          
          const createResponse = await fetch('/api/users', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(newUser),
          })
          
          if (createResponse.ok) {
            const createdUser = await createResponse.json()
            setUser(createdUser)
          }
        }
        
        // Fetch Farcaster profile from Airstack (in a real app)
        // For now, we'll use mock data
        setFarcasterProfile({
          profileDisplayName: privyUser.displayName || 'User',
          profileName: farcasterId,
          profileBio: '',
          profileImage: privyUser.avatarUrl || '/images/default-avatar.svg',
        })
        
        setLoading(false)
      } catch (error) {
        console.error('Error fetching user data:', error)
        setLoading(false)
      }
    }
    
    fetchUserData()
  }, [ready, authenticated, privyUser])

  return {
    user,
    farcasterProfile,
    isAuthenticated: authenticated,
    loading: loading || !ready,
  }
}

