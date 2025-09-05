export const BOUNTY_STATUSES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const REPUTATION_THRESHOLDS = {
  BRONZE: 0,
  SILVER: 50,
  GOLD: 100,
  PLATINUM: 200,
} as const;

export const PLATFORM_FEE_PERCENTAGE = 2.5; // 2.5% platform fee

export const MOCK_USERS: Record<string, any> = {
  'user1': {
    userId: 'user1',
    handle: 'alex_courier',
    profilePictureUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    onChainAddress: '0x1234...5678',
    reputationScore: 4.8,
    totalDeliveries: 127,
    successRate: 98.4,
  },
  'user2': {
    userId: 'user2',
    handle: 'sarah_delivers',
    profilePictureUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    onChainAddress: '0x8765...4321',
    reputationScore: 4.9,
    totalDeliveries: 89,
    successRate: 99.1,
  },
};
