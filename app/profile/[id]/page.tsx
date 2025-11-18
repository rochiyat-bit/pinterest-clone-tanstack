'use client';

import { use } from 'react';
import { useUser } from '@/hooks/useUser';
import { usePins } from '@/hooks/usePins';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { MasonryGrid } from '@/components/pin/MasonryGrid';
import { Loader2, Settings } from 'lucide-react';
import Image from 'next/image';

interface ProfilePageProps {
  params: Promise<{ id: string }>;
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { id } = use(params);
  const { data: user, isLoading: userLoading, isError: userError } = useUser(id);
  const { data: pinsData, isLoading: pinsLoading } = usePins({});

  // Filter pins by user (in real app, this would be done server-side)
  const userPins = pinsData?.pages.flatMap(page =>
    page.pins.filter(pin => pin.userId === id)
  ) ?? [];

  if (userLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-red-600" />
        </div>
      </div>
    );
  }

  if (userError || !user) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="text-center py-20">
          <p className="text-red-600 text-lg">User not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="text-center mb-8">
          {/* Avatar */}
          <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto mb-4 overflow-hidden">
            {user.avatar && (
              <Image
                src={user.avatar}
                alt={user.username}
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          {/* Username */}
          <h1 className="text-4xl font-bold mb-2">{user.username}</h1>

          {/* Email */}
          <p className="text-gray-600 mb-4">{user.email}</p>

          {/* Bio */}
          {user.bio && (
            <p className="text-gray-700 max-w-xl mx-auto mb-6">{user.bio}</p>
          )}

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{user.followersCount}</p>
              <p className="text-gray-600 text-sm">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{user.followingCount}</p>
              <p className="text-gray-600 text-sm">Following</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{userPins.length}</p>
              <p className="text-gray-600 text-sm">Pins</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-center gap-3">
            <Button variant="secondary">Follow</Button>
            <Button variant="ghost">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <div className="flex justify-center gap-8">
            <button className="px-4 py-3 font-semibold border-b-4 border-gray-900">
              Created
            </button>
            <button className="px-4 py-3 font-semibold text-gray-500 hover:text-gray-900">
              Saved
            </button>
          </div>
        </div>

        {/* Pins Grid */}
        {pinsLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-red-600" />
          </div>
        ) : userPins.length > 0 ? (
          <MasonryGrid pins={userPins} />
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No pins yet</p>
            <p className="text-gray-400 mt-2">
              Start creating and sharing your ideas
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
