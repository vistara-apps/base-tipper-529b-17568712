// User model
export interface User {
  farcasterId: string;
  baseWalletAddress?: string;
  createdAt: Date;
}

// CreatorProfile model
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

// Extended User model with relationships
export interface UserWithRelationships extends User {
  tipsSent?: Tip[];
  tipsReceived?: Tip[];
  creatorProfile?: CreatorProfile;
}

// Transaction Fee
export const TRANSACTION_FEE_PERCENTAGE = 0.5; // 0.5%
export const TRANSACTION_FEE_CAP = 5; // $5 maximum fee

