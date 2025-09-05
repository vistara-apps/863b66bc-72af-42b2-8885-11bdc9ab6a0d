'use client';

import { useState } from 'react';
import { X, Upload, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActionSheetProps {
  isOpen: boolean;
  onClose: () => void;
  variant: 'selectCourier' | 'submitProof' | 'rateUser';
  title: string;
  children: React.ReactNode;
}

export function ActionSheet({ isOpen, onClose, variant, title, children }: ActionSheetProps) {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-gradient-to-br from-purple-600 to-indigo-700 rounded-t-2xl p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:bg-opacity-10 rounded-full transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {children}
      </div>
    </div>
  );
}

interface ProofSubmissionProps {
  onSubmit: (proof: { image: File; notes: string }) => void;
  isSubmitting?: boolean;
}

export function ProofSubmissionSheet({ onSubmit, isSubmitting = false }: ProofSubmissionProps) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
  };
  
  const handleSubmit = () => {
    if (selectedImage) {
      onSubmit({ image: selectedImage, notes });
    }
  };
  
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Upload Delivery Photo</label>
        <div className="border-2 border-dashed border-white border-opacity-30 rounded-lg p-4 text-center">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            id="proof-upload"
          />
          <label htmlFor="proof-upload" className="cursor-pointer">
            <Upload className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm text-gray-300">
              {selectedImage ? selectedImage.name : 'Tap to select photo'}
            </p>
          </label>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Delivery Notes (Optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add any notes about the delivery..."
          className="w-full p-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400 resize-none"
          rows={3}
        />
      </div>
      
      <button
        onClick={handleSubmit}
        disabled={!selectedImage || isSubmitting}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Proof of Delivery'}
      </button>
    </div>
  );
}

interface RatingSheetProps {
  userName: string;
  onSubmit: (rating: { score: number; comment: string }) => void;
  isSubmitting?: boolean;
}

export function RatingSheet({ userName, onSubmit, isSubmitting = false }: RatingSheetProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  
  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit({ score: rating, comment });
    }
  };
  
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-gray-300 mb-3">Rate your experience with {userName}</p>
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className="p-1"
            >
              <Star
                className={cn(
                  'w-8 h-8 transition-colors duration-200',
                  star <= rating
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-400'
                )}
              />
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Comment (Optional)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
          className="w-full p-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-gray-400 resize-none"
          rows={3}
        />
      </div>
      
      <button
        onClick={handleSubmit}
        disabled={rating === 0 || isSubmitting}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Rating'}
      </button>
    </div>
  );
}
