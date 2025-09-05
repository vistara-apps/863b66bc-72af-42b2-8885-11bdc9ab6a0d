'use client';

import { useState } from 'react';
import { Home, Plus, Package, User, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'create', label: 'Create', icon: Plus },
    { id: 'deliveries', label: 'Deliveries', icon: Package },
    { id: 'profile', label: 'Profile', icon: User },
  ];
  
  return (
    <>
      {/* Mobile Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-600 to-indigo-700 border-t border-white border-opacity-20 z-40">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-200',
                  activeTab === item.id
                    ? 'bg-white bg-opacity-20 text-white'
                    : 'text-gray-300 hover:text-white'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-purple-600 to-indigo-700 border-r border-white border-opacity-20 flex-col z-40">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white">Ship & Earn</h1>
          <p className="text-sm text-gray-300 mt-1">Decentralized delivery bounties</p>
        </div>
        
        <nav className="flex-1 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 mb-2',
                  activeTab === item.id
                    ? 'bg-white bg-opacity-20 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white hover:bg-opacity-10'
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
