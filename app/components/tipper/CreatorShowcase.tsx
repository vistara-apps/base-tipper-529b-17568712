'use client'

import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { CreatorCard } from '../creator/CreatorCard'
import { User, CreatorProfile } from '@/app/models'

interface CreatorWithProfile {
  user: User
  profile: CreatorProfile | null
  farcasterProfile: any
  goalProgress: number
}

interface CreatorShowcaseProps {
  creators: CreatorWithProfile[]
  title?: string
}

export function CreatorShowcase({
  creators,
  title = 'Recently Tipped Creators',
}: CreatorShowcaseProps) {
  if (creators.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            No creators to display
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {creators.map((creator) => (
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
      </CardContent>
    </Card>
  )
}

