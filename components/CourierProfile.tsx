'use client';

import { User } from '@/lib/types';
import { getReputationBadge } from '@/lib/utils';
import { Star, Package, TrendingUp } from 'lucide-react';
import Image from 'next/image';

interface CourierProfileProps {
  courier: User;
  variant?: 'basic' | 'detailed';
}

export function CourierProfile({ courier, variant = 'basic' }: CourierProfileProps) {
  const reputationBadge = getReputationBadge(courier.reputationScore);
  
  if (variant === 'basic') {
    return (
      <div className="flex items-center gap-3">
        {courier.profilePictureUrl && (
          <Image
            src={courier.profilePictureUrl}
            alt={courier.handle}
            width={40}
            height={40}
            className="rounded-full"
          />
        )}
        <div>
          <p className="font-medium">{courier.handle}</p>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-300">{courier.reputationScore.toFixed(1)}</span>
            <span className={`text-xs ${reputationBadge.color}`}>{reputationBadge.label}</span>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-4 mb-4">
        {courier.profilePictureUrl && (
          <Image
            src={courier.profilePictureUrl}
            alt={courier.handle}
            width={60}
            height={60}
            className="rounded-full"
          />
        )}
        <div>
          <h3 className="text-xl font-bold">{courier.handle}</h3>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-lg font-medium">{courier.reputationScore.toFixed(1)}</span>
            <span className={`text-sm ${reputationBadge.color}`}>{reputationBadge.label}</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="metric-card">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-gray-300">Total Deliveries</span>
          </div>
          <p className="text-2xl font-bold">{courier.totalDeliveries}</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-gray-300">Success Rate</span>
          </div>
          <p className="text-2xl font-bold">{courier.successRate}%</p>
        </div>
      </div>
    </div>
  );
}
