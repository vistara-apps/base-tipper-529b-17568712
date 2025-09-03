# Base Tipper - Technical Specification

## Overview

Base Tipper is a Base MiniApp that allows users to easily tip creators using USDC on the Base network. The application provides features such as tipping goals, progress tracking, and creator showcases.

## Architecture

### Frontend

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **State Management**: React Hooks and Context
- **Authentication**: Privy for wallet connection and Farcaster authentication

### Backend

- **API Routes**: Next.js API routes for handling user data, creator profiles, and tips
- **Database**: In the current implementation, we use in-memory storage for demonstration purposes. In production, this would be replaced with a proper database like PostgreSQL or MongoDB.

### Blockchain Integration

- **Network**: Base (Ethereum L2)
- **Token**: USDC (0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913)
- **Wallet Connection**: Privy for seamless wallet connection and transaction handling
- **Transaction Handling**: ethers.js for interacting with the USDC contract

## Data Models

### User

```typescript
interface User {
  farcasterId: string;
  baseWalletAddress?: string;
  createdAt: Date;
}
```

### CreatorProfile

```typescript
interface CreatorProfile {
  userId: string;
  bio: string;
  tippingGoal?: string;
  tippingGoalAmount?: number;
  tippingGoalProgress?: number;
  createdAt: Date;
}
```

### Tip

```typescript
interface Tip {
  id: string;
  senderId: string;
  receiverId: string;
  amount: number;
  currency: string; // Usually "USDC"
  transactionHash: string;
  timestamp: Date;
}
```

## API Endpoints

### Users

- `POST /api/users` - Create or update a user
- `GET /api/users/:id` - Get a user by Farcaster ID
- `PUT /api/users/:id` - Update a user

### Creator Profiles

- `POST /api/creators` - Create or update a creator profile
- `GET /api/creators/:id` - Get a creator profile by user ID
- `PUT /api/creators/:id` - Update a creator profile

### Tips

- `POST /api/tips` - Record a new tip
- `GET /api/tips/received/:id` - Get tips received by a user
- `GET /api/tips/sent/:id` - Get tips sent by a user

### Webhook

- `POST /api/webhook` - Handle Farcaster Frame actions

## User Flows

### User Sending a Tip

1. User views a creator's profile
2. User taps the "Tip Creator" button
3. A modal appears asking for the tip amount
4. User confirms the amount
5. Privy prompts the user to connect/confirm their wallet
6. User approves the transaction via Privy
7. Transaction is submitted to the Base network
8. Success message displayed after transaction confirmation
9. Creator's tipping goal progress is updated in real-time

### Creator Setting Up Tipping

1. Creator navigates to their profile settings
2. Creator enables "Tipping"
3. Creator optionally sets a "Tipping Goal" (e.g., "Buy new mic")
4. Creator optionally sets a target amount for their goal
5. Creator saves settings
6. Creator's profile now displays tipping options and goal progress

## External Integrations

### Privy

Used for wallet connection and authentication. Privy provides a seamless user experience for connecting wallets and handling on-chain transactions.

### Airstack

Used to fetch Farcaster profile data and on-chain data to enrich the user experience.

### Base RPC

Used to interact with the Base blockchain for querying balances and confirming transaction status.

## Business Model

Base Tipper charges a 0.5% transaction fee on each tip, capped at $5. This fee is automatically deducted from the tip amount before it is sent to the creator.

## Security Considerations

- All transactions are performed on-chain, ensuring transparency and security
- Privy handles wallet connection and transaction signing securely
- Input validation is performed on all user inputs
- API endpoints validate request data before processing

## Future Enhancements

1. **Persistent Database**: Replace in-memory storage with a proper database
2. **Enhanced Analytics**: Provide creators with detailed analytics on their tips
3. **Subscription Model**: Add a subscription option for creators to access premium features
4. **Tokenized Rewards**: Implement a tokenized reward system for tippers
5. **Multi-chain Support**: Expand beyond Base to support other EVM-compatible chains

