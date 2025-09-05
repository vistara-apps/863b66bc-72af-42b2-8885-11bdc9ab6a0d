'use client';

import { Bounty } from '@/lib/types';
import { formatUSDC, timeAgo, getReputationBadge } from '@/lib/utils';
import { StatusBadge } from './StatusBadge';
import { MapPin, Clock, Star, User } from 'lucide-react';
import Image from 'next/image';

interface BountyCardProps {
  bounty: Bounty;
  variant?: 'active' | 'completed' | 'mine';
  onAccept?: (bountyId: string) => void;
  onViewDetails?: (bountyId: string) => void;
}

export function BountyCard({ 
  bounty, 
  variant = 'active',
  onAccept,
  onViewDetails 
}: BountyCardProps) {
  const reputationBadge = bounty.creator ? getReputationBadge(bounty.creator.reputationScore) : null;
  
  return (
    <div className="glass-card p-4 hover:bg-opacity-15 transition-all duration-200 animate-fade-in">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          {bounty.creator?.profilePictureUrl && (
            <Image
              src={bounty.creator.profilePictureUrl}
              alt={bounty.creator.handle}
              width={32}
              height={32}
              className="rounded-full"
            />
          )}
          <div>
            <p className="font-medium text-sm">{bounty.creator?.handle || 'Anonymous'}</p>
            {reputationBadge && (
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs text-gray-300">{bounty.creator?.reputationScore.toFixed(1)}</span>
                <span className={`text-xs ${reputationBadge.color}`}>{reputationBadge.label}</span>
              </div>
            )}
          </div>
        </div>
        <StatusBadge status={bounty.status} />
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-start gap-2">
          <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="text-green-300">From: {bounty.pickupLocation}</p>
            <p className="text-red-300">To: {bounty.dropoffLocation}</p>
          </div>
        </div>
        
        <p className="text-sm text-gray-300 line-clamp-2">{bounty.itemDescription}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            {timeAgo(bounty.createdAt)}
          </div>
          <div className="text-lg font-bold text-green-400">
            {formatUSDC(bounty.rewardAmount)}
          </div>
        </div>
      </div>
      
      <div className="flex gap-2">
        {variant === 'active' && bounty.status === 'pending' && onAccept && (
          <button
            onClick={() => onAccept(bounty.bountyId)}
            className="btn-primary flex-1"
          >
            Accept Bounty
          </button>
        )}
        
        {onViewDetails && (
          <button
            onClick={() => onViewDetails(bounty.bountyId)}
            className="btn-secondary flex-1"
          >
            View Details
          </button>
        )}
      </div>
    </div>
  );
}
