'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Navigation } from '@/components/Navigation';
import { BountyCard } from '@/components/BountyCard';
import { CourierProfile } from '@/components/CourierProfile';
import { CreateBountyForm } from '@/components/CreateBountyForm';
import { ActionSheet, ProofSubmissionSheet, RatingSheet } from '@/components/ActionSheet';
import { StatusBadge } from '@/components/StatusBadge';
import { Bounty, User } from '@/lib/types';
import { MOCK_USERS } from '@/lib/constants';
import { formatUSDC, timeAgo } from '@/lib/utils';
import { 
  MapPin, 
  TrendingUp, 
  Package, 
  Star, 
  Clock,
  Search,
  Filter,
  Bell,
  Settings2
} from 'lucide-react';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [activeTab, setActiveTab] = useState('home');
  const [actionSheet, setActionSheet] = useState<{
    isOpen: boolean;
    variant: 'selectCourier' | 'submitProof' | 'rateUser';
    data?: any;
  }>({ isOpen: false, variant: 'selectCourier' });
  
  // Mock data
  const [bounties, setBounties] = useState<Bounty[]>([
    {
      bountyId: '1',
      creatorId: 'user1',
      pickupLocation: '123 Main St, Downtown',
      dropoffLocation: '456 Oak Ave, Uptown',
      itemDescription: 'Small package - electronics (fragile)',
      rewardAmount: 25.00,
      status: 'pending',
      createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      creator: MOCK_USERS.user1,
    },
    {
      bountyId: '2',
      creatorId: 'user2',
      pickupLocation: '789 Pine St, Midtown',
      dropoffLocation: '321 Elm Dr, Suburbs',
      itemDescription: 'Documents for legal office',
      rewardAmount: 15.00,
      status: 'in_progress',
      courierId: 'user1',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      creator: MOCK_USERS.user2,
      courier: MOCK_USERS.user1,
    },
    {
      bountyId: '3',
      creatorId: 'user1',
      pickupLocation: 'Coffee Shop on 5th',
      dropoffLocation: 'Office Building, Floor 12',
      itemDescription: 'Lunch delivery - 2 sandwiches',
      rewardAmount: 12.50,
      status: 'completed',
      courierId: 'user2',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      completedAt: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
      creator: MOCK_USERS.user1,
      courier: MOCK_USERS.user2,
    },
  ]);
  
  const [currentUser] = useState<User>(MOCK_USERS.user1);
  
  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);
  
  const handleAcceptBounty = (bountyId: string) => {
    setBounties(prev => prev.map(bounty => 
      bounty.bountyId === bountyId 
        ? { ...bounty, status: 'in_progress', courierId: currentUser.userId, courier: currentUser }
        : bounty
    ));
  };
  
  const handleCreateBounty = (bountyData: any) => {
    const newBounty: Bounty = {
      bountyId: Date.now().toString(),
      creatorId: currentUser.userId,
      ...bountyData,
      status: 'pending',
      createdAt: new Date(),
      creator: currentUser,
    };
    setBounties(prev => [newBounty, ...prev]);
    setActiveTab('home');
  };
  
  const handleSubmitProof = (bountyId: string, proof: { image: File; notes: string }) => {
    // In a real app, this would upload to Pinata and get IPFS hash
    setBounties(prev => prev.map(bounty => 
      bounty.bountyId === bountyId 
        ? { ...bounty, proofOfDeliveryUrl: 'ipfs://mock-hash', status: 'completed', completedAt: new Date() }
        : bounty
    ));
    setActionSheet({ isOpen: false, variant: 'submitProof' });
  };
  
  const handleRateUser = (rating: { score: number; comment: string }) => {
    // In a real app, this would submit rating to blockchain
    setActionSheet({ isOpen: false, variant: 'rateUser' });
  };
  
  const renderHomeTab = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Ship & Earn</h1>
          <p className="text-gray-300">Decentralized delivery bounties, earned your way.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white hover:bg-opacity-10 rounded-full transition-colors duration-200">
            <Bell className="w-5 h-5" />
          </button>
          <Wallet>
            <ConnectWallet>
              <Avatar className="w-8 h-8" />
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="metric-card">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-gray-300">Active Bounties</span>
          </div>
          <p className="text-2xl font-bold">{bounties.filter(b => b.status === 'pending').length}</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-sm text-gray-300">Total Earned</span>
          </div>
          <p className="text-2xl font-bold">{formatUSDC(150.68)}</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-300">Rating</span>
          </div>
          <p className="text-2xl font-bold">{currentUser.reputationScore.toFixed(1)}</p>
        </div>
        
        <div className="metric-card">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">Deliveries</span>
          </div>
          <p className="text-2xl font-bold">{currentUser.totalDeliveries}</p>
        </div>
      </div>
      
      {/* Search and Filter */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search bounties..."
            className="w-full pl-10 pr-4 py-2 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400"
          />
        </div>
        <button className="btn-secondary">
          <Filter className="w-4 h-4" />
        </button>
      </div>
      
      {/* Available Bounties */}
      <div>
        <h2 className="text-xl font-bold mb-4">Available Bounties</h2>
        <div className="space-y-4">
          {bounties.filter(b => b.status === 'pending').map(bounty => (
            <BountyCard
              key={bounty.bountyId}
              bounty={bounty}
              variant="active"
              onAccept={handleAcceptBounty}
            />
          ))}
        </div>
      </div>
    </div>
  );
  
  const renderCreateTab = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Create Bounty</h1>
        <p className="text-gray-300">Set up a new delivery bounty</p>
      </div>
      
      <div className="glass-card p-6">
        <CreateBountyForm onSubmit={handleCreateBounty} />
      </div>
    </div>
  );
  
  const renderDeliveriesTab = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Deliveries</h1>
        <p className="text-gray-300">Track your active and completed deliveries</p>
      </div>
      
      <div className="space-y-4">
        {bounties.filter(b => b.courierId === currentUser.userId || b.creatorId === currentUser.userId).map(bounty => (
          <BountyCard
            key={bounty.bountyId}
            bounty={bounty}
            variant="mine"
            onViewDetails={(id) => {
              if (bounty.status === 'in_progress' && bounty.courierId === currentUser.userId) {
                setActionSheet({ 
                  isOpen: true, 
                  variant: 'submitProof',
                  data: { bountyId: id }
                });
              }
            }}
          />
        ))}
      </div>
    </div>
  );
  
  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-gray-300">Your courier profile and settings</p>
      </div>
      
      <CourierProfile courier={currentUser} variant="detailed" />
      
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-4">Settings</h3>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-3 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200">
            <span>Notification Preferences</span>
            <Settings2 className="w-4 h-4" />
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200">
            <span>Payment Settings</span>
            <Settings2 className="w-4 h-4" />
          </button>
          <button className="w-full flex items-center justify-between p-3 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors duration-200">
            <span>Privacy & Security</span>
            <Settings2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
  
  const renderContent = () => {
    switch (activeTab) {
      case 'home': return renderHomeTab();
      case 'create': return renderCreateTab();
      case 'deliveries': return renderDeliveriesTab();
      case 'profile': return renderProfileTab();
      default: return renderHomeTab();
    }
  };
  
  return (
    <div className="min-h-screen">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="md:ml-64 pb-20 md:pb-0">
        <div className="container max-w-4xl mx-auto px-4 py-6">
          {renderContent()}
        </div>
      </main>
      
      {/* Action Sheets */}
      <ActionSheet
        isOpen={actionSheet.isOpen}
        onClose={() => setActionSheet({ isOpen: false, variant: 'selectCourier' })}
        variant={actionSheet.variant}
        title={
          actionSheet.variant === 'submitProof' ? 'Submit Proof of Delivery' :
          actionSheet.variant === 'rateUser' ? 'Rate User' :
          'Select Courier'
        }
      >
        {actionSheet.variant === 'submitProof' && (
          <ProofSubmissionSheet
            onSubmit={(proof) => handleSubmitProof(actionSheet.data?.bountyId, proof)}
          />
        )}
        {actionSheet.variant === 'rateUser' && (
          <RatingSheet
            userName="Alex Courier"
            onSubmit={handleRateUser}
          />
        )}
      </ActionSheet>
    </div>
  );
}
