'use client';

import { usePin } from '@/hooks/usePin';
import { useLikePin } from '@/hooks/useLikePin';
import { useSavePin } from '@/hooks/useSavePin';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Heart, Bookmark, Share2, Loader2, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { use } from 'react';
import clsx from 'clsx';
import { format } from 'date-fns';

interface PinDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function PinDetailPage({ params }: PinDetailPageProps) {
  const { id } = use(params);
  const { data: pin, isLoading, isError, error } = usePin(id);
  const likePin = useLikePin();
  const savePin = useSavePin();

  const handleLike = () => {
    if (pin) {
      likePin.mutate(pin.id);
    }
  };

  const handleSave = () => {
    if (pin) {
      savePin.mutate(pin.id);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-red-600" />
        </div>
      </div>
    );
  }

  if (isError || !pin) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="text-center py-20">
          <p className="text-red-600 text-lg">
            {error instanceof Error ? error.message : 'Pin not found'}
          </p>
          <Link href="/" className="mt-4 inline-block">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            Back
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left: Image */}
            <div className="bg-gray-100 flex items-center justify-center p-8">
              <div className="w-full">
                <Image
                  src={pin.imageUrl}
                  alt={pin.title}
                  width={600}
                  height={800}
                  className="w-full h-auto rounded-2xl"
                  priority
                />
              </div>
            </div>

            {/* Right: Details */}
            <div className="p-8 flex flex-col">
              {/* Actions */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {}}
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {}}
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>

                <Button
                  onClick={handleSave}
                  disabled={savePin.isPending}
                  variant={pin.isSaved ? 'secondary' : 'primary'}
                >
                  {pin.isSaved ? 'Saved' : 'Save'}
                </Button>
              </div>

              {/* Title & Description */}
              <div className="flex-1">
                <h1 className="text-4xl font-bold mb-4">{pin.title}</h1>

                {pin.description && (
                  <p className="text-gray-700 text-lg mb-6">{pin.description}</p>
                )}

                {/* Category */}
                <div className="mb-6">
                  <span className="inline-block px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-700">
                    {pin.category}
                  </span>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-200">
                  <button
                    onClick={handleLike}
                    disabled={likePin.isPending}
                    className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
                  >
                    <Heart
                      className={clsx(
                        'w-5 h-5',
                        pin.isLiked && 'fill-current text-red-500'
                      )}
                    />
                    <span className="font-semibold">{pin.likesCount}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <Bookmark className="w-5 h-5 text-gray-600" />
                    <span className="font-semibold">{pin.savesCount}</span>
                  </div>
                </div>

                {/* User Info */}
                {pin.user && (
                  <Link
                    href={`/profile/${pin.user.id}`}
                    className="flex items-center gap-3 hover:bg-gray-50 p-3 rounded-lg transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                      {pin.user.avatar && (
                        <Image
                          src={pin.user.avatar}
                          alt={pin.user.username}
                          width={48}
                          height={48}
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{pin.user.username}</p>
                      {pin.user.bio && (
                        <p className="text-sm text-gray-600 line-clamp-1">
                          {pin.user.bio}
                        </p>
                      )}
                    </div>
                  </Link>
                )}

                {/* Created Date */}
                <div className="mt-6 text-sm text-gray-500">
                  Created {format(new Date(pin.createdAt), 'MMMM dd, yyyy')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Pins Section (Placeholder) */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">More like this</h2>
          <p className="text-gray-500">Related pins will appear here...</p>
        </div>
      </main>
    </div>
  );
}
