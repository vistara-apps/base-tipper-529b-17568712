'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { useTipping } from '@/app/hooks/useTipping'
import { calculateTransactionFee } from '@/app/utils/wallet'

interface Creator {
  id: string
  name: string
  username: string
  walletAddress: string
  profileImage: string
}

interface TipModalProps {
  creator: Creator
  onClose: () => void
}

export function TipModal({ creator, onClose }: TipModalProps) {
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const { sendTipToCreator, loading } = useTipping()

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Only allow numbers and decimals
    if (/^\d*\.?\d*$/.test(value)) {
      setAmount(value)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!amount || parseFloat(amount) <= 0) {
      return
    }
    
    const success = await sendTipToCreator(
      creator.id,
      creator.walletAddress,
      parseFloat(amount)
    )
    
    if (success) {
      onClose()
    }
  }

  const fee = amount ? calculateTransactionFee(parseFloat(amount)) : 0
  const netAmount = amount ? parseFloat(amount) - fee : 0

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-lg max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Tip Creator</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            ✕
          </button>
        </div>
        
        <div className="flex items-center gap-3 mb-6">
          <img
            src={creator.profileImage}
            alt={creator.name}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <p className="font-medium">{creator.name}</p>
            <p className="text-sm text-muted-foreground">@{creator.username}</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="amount" className="text-sm font-medium">
              Amount (USDC)
            </label>
            <Input
              id="amount"
              placeholder="0.00"
              value={amount}
              onChange={handleAmountChange}
              required
            />
            {amount && (
              <div className="text-xs text-muted-foreground">
                <p>Fee: {fee.toFixed(2)} USDC ({(fee / parseFloat(amount) * 100).toFixed(2)}%)</p>
                <p>Creator receives: {netAmount.toFixed(2)} USDC</p>
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium">
              Message (optional)
            </label>
            <textarea
              id="message"
              className="w-full min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm"
              placeholder="Add a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!amount || parseFloat(amount) <= 0 || loading}
            >
              {loading ? 'Processing...' : 'Send Tip'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

