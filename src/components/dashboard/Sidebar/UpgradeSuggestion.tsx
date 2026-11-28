'use client';

import { useRouter } from 'next/navigation';
import { ArrowUpRight, Sparkles, Rocket } from 'lucide-react';

interface UpgradeSuggestionProps {
  currentPlan: 'free' | 'pro' | 'premium';
  isCollapsed?: boolean;
}

export const UpgradeSuggestion = ({ currentPlan, isCollapsed }: UpgradeSuggestionProps) => {
  const router = useRouter();

  if (currentPlan === 'premium') return null;

  const suggestions = {
    free: {
      icon: <Rocket className="h-4 w-4 text-[#FF3B30]" />,
      title: '⚡ Upgrade Now',
      subtitle: 'Get Pro Plan',
    },
    pro: {
      icon: <Sparkles className="h-4 w-4 text-[#FF3B30]" />,
      title: '🚀 Go Premium',
      subtitle: 'Unlock All',
    },
  };

  const suggestion = suggestions[currentPlan];

  const handleClick = () => {
    router.push('/user/subscription');
  };

  return (
    <button
      onClick={handleClick}
      className="mt-1.5 w-full overflow-hidden rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 transition-all hover:scale-[1.02] hover:shadow-md hover:from-orange-100 hover:to-orange-200"
    >
      <div className="relative px-2.5 py-2">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-3 -top-3 h-12 w-12 rounded-full bg-[#FF3B30]" />
          <div className="absolute -bottom-3 -left-3 h-12 w-12 rounded-full bg-[#FF3B30]" />
        </div>
        
        {/* Content */}
        <div className="relative flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              {suggestion.icon}
              <p className="text-xs font-medium text-gray-900">{suggestion.title}</p>
            </div>
            <p className="mt-0.5 text-[10px] font-medium text-[#FF3B30]">
              {suggestion.subtitle}
            </p>
          </div>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#FF3B30]" />
        </div>
      </div>
    </button>
  );
}; 