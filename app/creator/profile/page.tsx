'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'
import { CreatorCard } from '@/app/components/creator/CreatorCard'
import { CreatorProfileForm } from '@/app/components/creator/CreatorProfileForm'
import { TipHistory } from '@/app/components/creator/TipHistory'
import { useAuth } from '@/app/hooks/useAuth'
import { useCreator } from '@/app/hooks/useCreator'

export default function CreatorProfilePage() {
  const router = useRouter()
  const { user, farcasterProfile, isAuthenticated, loading } = useAuth()
  const {
    creatorProfile,
    tipsReceived,
    loading: creatorLoading,
    updateCreatorProfile,
    calculateGoalProgress,
  } = useCreator()

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/')
    }
  }, [loading, isAuthenticated, router])

  if (loading || creatorLoading || !user) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl">Loading...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Creator Profile</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <CreatorCard
                user={user}
                profile={creatorProfile}
                farcasterProfile={farcasterProfile}
                goalProgress={calculateGoalProgress()}
                variant="withGoal"
              />
              
              <div className="mt-8">
                <TipHistory tips={tipsReceived} />
              </div>
            </div>
            
            <div>
              <CreatorProfileForm
                profile={creatorProfile}
                onSave={updateCreatorProfile}
              />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

