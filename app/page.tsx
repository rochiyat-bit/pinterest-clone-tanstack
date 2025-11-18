'use client';

import { useState, useEffect, useRef } from 'react';
import { usePins } from '@/hooks/usePins';
import { MasonryGrid } from '@/components/pin/MasonryGrid';
import { Navbar } from '@/components/layout/Navbar';
import { CategoryBar } from '@/components/layout/CategoryBar';
import { Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function HomePage() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState('');
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = usePins({
    category: selectedCategory,
    search: searchQuery,
    pageSize: 20,
  });

  // Infinite scroll dengan Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = loadMoreRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Flatten semua pins dari pages
  const allPins = data?.pages.flatMap((page) => page.pins) ?? [];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <CategoryBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <main className="max-w-screen-2xl mx-auto px-4 py-6">
        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-red-600" />
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="text-center py-20">
            <p className="text-red-600 text-lg">
              Error: {error instanceof Error ? error.message : 'Failed to load pins'}
            </p>
          </div>
        )}

        {/* Pins Grid */}
        {!isLoading && !isError && allPins.length > 0 && (
          <>
            <MasonryGrid pins={allPins} />

            {/* Load More Trigger */}
            <div ref={loadMoreRef} className="py-8">
              {isFetchingNextPage && (
                <div className="flex justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-red-600" />
                </div>
              )}
            </div>
          </>
        )}

        {/* Empty State */}
        {!isLoading && !isError && allPins.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No pins found</p>
            <p className="text-gray-400 mt-2">
              Try searching for something else or browse different categories
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
