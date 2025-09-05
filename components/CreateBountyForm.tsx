'use client';

import { useState } from 'react';
import { MapPin, Package, DollarSign } from 'lucide-react';

interface CreateBountyFormProps {
  onSubmit: (bounty: {
    pickupLocation: string;
    dropoffLocation: string;
    itemDescription: string;
    rewardAmount: number;
  }) => void;
  isSubmitting?: boolean;
}

export function CreateBountyForm({ onSubmit, isSubmitting = false }: CreateBountyFormProps) {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    itemDescription: '',
    rewardAmount: 0,
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.pickupLocation && formData.dropoffLocation && formData.itemDescription && formData.rewardAmount > 0) {
      onSubmit(formData);
    }
  };
  
  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-2">
          <MapPin className="w-4 h-4 inline mr-2" />
          Pickup Location
        </label>
        <input
          type="text"
          value={formData.pickupLocation}
          onChange={(e) => handleInputChange('pickupLocation', e.target.value)}
          placeholder="Enter pickup address..."
          className="w-full p-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">
          <MapPin className="w-4 h-4 inline mr-2" />
          Drop-off Location
        </label>
        <input
          type="text"
          value={formData.dropoffLocation}
          onChange={(e) => handleInputChange('dropoffLocation', e.target.value)}
          placeholder="Enter drop-off address..."
          className="w-full p-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">
          <Package className="w-4 h-4 inline mr-2" />
          Item Description
        </label>
        <textarea
          value={formData.itemDescription}
          onChange={(e) => handleInputChange('itemDescription', e.target.value)}
          placeholder="Describe what needs to be delivered..."
          className="w-full p-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400 resize-none"
          rows={3}
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">
          <DollarSign className="w-4 h-4 inline mr-2" />
          Reward Amount (USDC)
        </label>
        <input
          type="number"
          value={formData.rewardAmount || ''}
          onChange={(e) => handleInputChange('rewardAmount', parseFloat(e.target.value) || 0)}
          placeholder="0.00"
          min="0"
          step="0.01"
          className="w-full p-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400"
          required
        />
      </div>
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Creating Bounty...' : 'Create Bounty'}
      </button>
    </form>
  );
}
