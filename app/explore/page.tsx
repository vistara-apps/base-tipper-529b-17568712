'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/app/components/Header'
import { Footer } from '@/app/components/Footer'
import { CreatorCard } from '@/app/components/creator/CreatorCard'
import { Input } from '@/app/components/ui/Input'
import { Button } from '@/app/components/ui/Button'
import { useAuth } from '@/app/hooks/useAuth'

export default function ExplorePage() {
  const { isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [creators, setCreators] = useState([])
  const [filteredCreators, setFilteredCreators] = useState([])
  
  // In a real app, we would fetch this data from the API
  useEffect(() => {
    // Mock data for demonstration
    const mockCreators = []
    
    setCreators(mockCreators)
    setFilteredCreators(mockCreators)
  }, [])
  
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredCreators(creators)
      return
    }
    
    const filtered = creators.filter((creator) => {
      const name = creator.farcasterProfile?.profileDisplayName || ''
      const username = creator.farcasterProfile?.profileName || ''
      const bio = creator.profile?.bio || ''
      
      const query = searchQuery.toLowerCase()
      return (
        name.toLowerCase().includes(query) ||
        username.toLowerCase().includes(query) ||
        bio.toLowerCase().includes(query)
      )
    })
    
    setFilteredCreators(filtered)
  }
  
  useEffect(() => {
    handleSearch()
  }, [searchQuery])

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Explore Creators</h1>
          
          <div className="mb-8">
            <div className="flex gap-2">
              <Input
                placeholder="Search creators..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
              />
              <Button onClick={handleSearch}>Search</Button>
            </div>
          </div>
          
          {filteredCreators.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">
                No creators found
              </p>
              {!isAuthenticated && (
                <p className="mt-4">
                  Connect your wallet to see creators
                </p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCreators.map((creator) => (
                <CreatorCard
                  key={creator.user.farcasterId}
                  user={creator.user}
                  profile={creator.profile}
                  farcasterProfile={creator.farcasterProfile}
                  goalProgress={creator.goalProgress}
                  variant="withGoal"
                />
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

