// User model
export interface User {
  farcasterId: string;
  baseWalletAddress?: string;
  createdAt: Date;
}

// Creator profile model
export interface CreatorProfile {
  userId: string;
  bio: string;
  tippingGoal?: string;
  tippingGoalAmount?: number;
  tippingGoalProgress?: number;
  createdAt: Date;
}

// Tip model
export interface Tip {
  id: string;
  senderId: string;
  receiverId: string;
  amount: number;
  currency: string; // Usually "USDC"
  transactionHash: string;
  timestamp: Date;
}

// Farcaster profile (from Airstack)
export interface FarcasterProfile {
  profileDisplayName?: string;
  profileName?: string;
  profileBio?: string;
  profileImage?: string;
  followerCount?: number;
  followingCount?: number;
}

