import { ethers } from 'ethers'

// USDC contract address on Base
export const USDC_CONTRACT_ADDRESS = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'

// USDC contract ABI (minimal for transfers)
export const USDC_ABI = [
  'function transfer(address to, uint256 amount) returns (bool)',
  'function balanceOf(address account) view returns (uint256)',
  'function decimals() view returns (uint8)',
]

// Format address for display (0x1234...5678)
export function formatAddress(address: string): string {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

// Calculate transaction fee (0.5%, capped at $5)
export function calculateTransactionFee(amount: number): number {
  const fee = amount * 0.005 // 0.5%
  return Math.min(fee, 5) // Cap at $5
}

// Get USDC balance for an address
export async function getUSDCBalance(
  provider: ethers.providers.Provider,
  address: string
): Promise<string> {
  try {
    const contract = new ethers.Contract(
      USDC_CONTRACT_ADDRESS,
      USDC_ABI,
      provider
    )
    
    const decimals = await contract.decimals()
    const balance = await contract.balanceOf(address)
    
    // Format balance with 6 decimals (USDC standard)
    return ethers.utils.formatUnits(balance, decimals)
  } catch (error) {
    console.error('Error getting USDC balance:', error)
    return '0'
  }
}

// Send USDC to an address
export async function sendUSDC(
  signer: ethers.Signer,
  toAddress: string,
  amount: number
): Promise<{ success: boolean; hash?: string; error?: string }> {
  try {
    const contract = new ethers.Contract(
      USDC_CONTRACT_ADDRESS,
      USDC_ABI,
      signer
    )
    
    const decimals = await contract.decimals()
    const amountInWei = ethers.utils.parseUnits(amount.toString(), decimals)
    
    const tx = await contract.transfer(toAddress, amountInWei)
    const receipt = await tx.wait()
    
    return {
      success: true,
      hash: receipt.transactionHash,
    }
  } catch (error) {
    console.error('Error sending USDC:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

