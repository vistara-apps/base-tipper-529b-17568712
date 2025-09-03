'use client'

export function Footer() {
  return (
    <footer className="border-t mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Base Tipper. All rights reserved.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://docs.base.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Base Docs
            </a>
            <a
              href="https://docs.privy.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Privy Docs
            </a>
            <a
              href="https://farcaster.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Farcaster
            </a>
          </div>
        </div>
        
        <div className="mt-4 text-center text-xs text-muted-foreground">
          <p>
            Base Tipper charges a 0.5% transaction fee on each tip, capped at $5.
          </p>
        </div>
      </div>
    </footer>
  )
}

