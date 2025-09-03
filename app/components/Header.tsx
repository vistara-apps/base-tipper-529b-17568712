'use client'

import { usePrivy } from '@privy-io/react-auth'
import { Button } from './ui/Button'
import { useAuth } from '../hooks/useAuth'
import { formatAddress } from '../utils/wallet'

export function Header() {
  const { login, logout } = usePrivy()
  const { user, farcasterProfile, isAuthenticated, loading } = useAuth()
  
  const displayName = farcasterProfile?.profileDisplayName || 'User'
  const profileImage = farcasterProfile?.profileImage || '/images/default-avatar.png'
  const walletAddress = user?.baseWalletAddress || ''

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/images/logo.png"
            alt="Base Tipper"
            className="h-8 w-8"
          />
          <h1 className="text-xl font-bold">Base Tipper</h1>
        </div>
        
        <div>
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2">
                {walletAddress && (
                  <p className="text-sm text-muted-foreground">
                    {formatAddress(walletAddress)}
                  </p>
                )}
                <div className="flex items-center gap-2">
                  <img
                    src={profileImage}
                    alt={displayName}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium">{displayName}</span>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => logout()}
              >
                Disconnect
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => login()}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Connect Wallet'}
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

