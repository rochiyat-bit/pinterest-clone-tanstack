'use client';

import { Button } from '@/components/ui/Button';
import clsx from 'clsx';

const categories = [
  'All',
  'Art',
  'Travel',
  'Food',
  'Fashion',
  'Design',
  'Photography',
  'Technology',
  'Nature',
];

interface CategoryBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryBar({ selectedCategory, onCategoryChange }: CategoryBarProps) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-[73px] z-40">
      <div className="max-w-screen-2xl mx-auto px-4 py-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((category) => {
            const isSelected = selectedCategory === category || (selectedCategory === '' && category === 'All');

            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category === 'All' ? '' : category)}
                className={clsx(
                  'px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors',
                  isSelected
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
