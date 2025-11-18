'use client';

import { Pin } from '@/types';
import { Heart, Bookmark, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useLikePin } from '@/hooks/useLikePin';
import { useSavePin } from '@/hooks/useSavePin';
import clsx from 'clsx';

interface PinCardProps {
  pin: Pin;
}

export function PinCard({ pin }: PinCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const likePin = useLikePin();
  const savePin = useSavePin();

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    likePin.mutate(pin.id);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    savePin.mutate(pin.id);
  };

  return (
    <Link href={`/pin/${pin.id}`}>
      <div
        className="relative group cursor-zoom-in rounded-2xl overflow-hidden bg-gray-100"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image */}
        <div className="relative w-full">
          <Image
            src={pin.imageUrl}
            alt={pin.title}
            width={300}
            height={400}
            className="w-full h-auto object-cover"
            loading="lazy"
          />

          {/* Overlay */}
          {isHovered && (
            <div className="absolute inset-0 bg-black/40 transition-opacity">
              {/* Top Actions */}
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  onClick={handleSave}
                  className={clsx(
                    'px-4 py-2 rounded-full font-semibold text-sm transition-colors',
                    pin.isSaved
                      ? 'bg-gray-900 text-white'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  )}
                >
                  {pin.isSaved ? 'Saved' : 'Save'}
                </button>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-lg line-clamp-2 mb-2">
                  {pin.title}
                </h3>

                {/* Stats */}
                <div className="flex items-center gap-4 text-white/90 text-sm">
                  <button
                    onClick={handleLike}
                    className="flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <Heart
                      className={clsx('w-4 h-4', pin.isLiked && 'fill-current text-red-500')}
                    />
                    {pin.likesCount}
                  </button>
                  <div className="flex items-center gap-1">
                    <Bookmark className="w-4 h-4" />
                    {pin.savesCount}
                  </div>
                </div>

                {/* User */}
                {pin.user && (
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 overflow-hidden">
                      {pin.user.avatar && (
                        <Image
                          src={pin.user.avatar}
                          alt={pin.user.username}
                          width={32}
                          height={32}
                        />
                      )}
                    </div>
                    <span className="text-white text-sm font-medium">
                      {pin.user.username}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
