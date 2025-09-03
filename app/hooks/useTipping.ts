'use client'

import { useState } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import { ethers } from 'ethers'
import { useAuth } from './useAuth'
import { calculateTransactionFee, sendUSDC } from '../utils/wallet'

export function useTipping() {
  const { login, authenticated, getEthersProvider } = usePrivy()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const sendTipToCreator = async (
    creatorId: string,
    creatorWalletAddress: string,
    amount: number
  ) => {
    if (!authenticated) {
      await login()
      return false
    }
    
    if (!user || !user.baseWalletAddress) {
      console.error('User wallet not connected')
      return false
    }
    
    try {
      setLoading(true)
      
      // Calculate fee
      const fee = calculateTransactionFee(amount)
      const netAmount = amount - fee
      
      // Get provider and signer
      const provider = await getEthersProvider()
      const signer = provider.getSigner()
      
      // Send USDC
      const result = await sendUSDC(
        signer,
        creatorWalletAddress,
        netAmount
      )
      
      if (!result.success) {
        console.error('Error sending tip:', result.error)
        setLoading(false)
        return false
      }
      
      // Record tip in database
      const tipData = {
        senderId: user.farcasterId,
        receiverId: creatorId,
        amount: netAmount,
        currency: 'USDC',
        transactionHash: result.hash,
        timestamp: new Date(),
      }
      
      const response = await fetch('/api/tips', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(tipData),
      })
      
      if (!response.ok) {
        console.error('Error recording tip in database')
      }
      
      setLoading(false)
      return true
    } catch (error) {
      console.error('Error sending tip:', error)
      setLoading(false)
      return false
    }
  }

  return {
    sendTipToCreator,
    loading,
  }
}

