export interface User {
  userId: string;
  handle: string;
  profilePictureUrl?: string;
  onChainAddress: string;
  reputationScore: number;
  totalDeliveries: number;
  successRate: number;
}

export interface Bounty {
  bountyId: string;
  creatorId: string;
  courierId?: string;
  pickupLocation: string;
  dropoffLocation: string;
  itemDescription: string;
  rewardAmount: number;
  status: BountyStatus;
  proofOfDeliveryUrl?: string;
  createdAt: Date;
  completedAt?: Date;
  creator?: User;
  courier?: User;
}

export type BountyStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface DeliveryProof {
  imageUrl: string;
  ipfsHash: string;
  timestamp: Date;
  location?: {
    lat: number;
    lng: number;
  };
}

export interface Rating {
  ratingId: string;
  fromUserId: string;
  toUserId: string;
  bountyId: string;
  score: number;
  comment?: string;
  createdAt: Date;
}
