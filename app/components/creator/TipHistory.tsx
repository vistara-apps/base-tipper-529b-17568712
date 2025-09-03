'use client'

import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Tip } from '@/app/models'
import { formatAddress } from '@/app/utils/wallet'

interface TipHistoryProps {
  tips: Tip[]
}

export function TipHistory({ tips }: TipHistoryProps) {
  if (tips.length === 0) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Tip History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-8">
            No tips received yet
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Tip History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tips.map((tip) => (
            <div
              key={tip.id}
              className="flex items-center justify-between border-b pb-2"
            >
              <div>
                <p className="text-sm font-medium">
                  From: {formatAddress(tip.senderId)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(tip.timestamp).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">
                  {tip.amount} {tip.currency}
                </p>
                <a
                  href={`https://basescan.org/tx/${tip.transactionHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline"
                >
                  View Transaction
                </a>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

