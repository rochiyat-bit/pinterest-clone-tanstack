import { Pin, User } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    username: 'johndoe',
    email: 'john@example.com',
    avatar: 'https://i.pravatar.cc/150?u=1',
    bio: 'Digital artist and designer',
    followersCount: 1234,
    followingCount: 567,
    pinsCount: 89,
    createdAt: new Date('2023-01-01').toISOString(),
    updatedAt: new Date('2024-01-01').toISOString(),
  },
  {
    id: '2',
    username: 'sarahsmith',
    email: 'sarah@example.com',
    avatar: 'https://i.pravatar.cc/150?u=2',
    bio: 'Travel photographer',
    followersCount: 2345,
    followingCount: 123,
    pinsCount: 234,
    createdAt: new Date('2023-02-01').toISOString(),
    updatedAt: new Date('2024-02-01').toISOString(),
  },
  {
    id: '3',
    username: 'alexchen',
    email: 'alex@example.com',
    avatar: 'https://i.pravatar.cc/150?u=3',
    bio: 'Interior design enthusiast',
    followersCount: 567,
    followingCount: 234,
    pinsCount: 156,
    createdAt: new Date('2023-03-01').toISOString(),
    updatedAt: new Date('2024-03-01').toISOString(),
  },
];

const categories = ['Art', 'Travel', 'Food', 'Fashion', 'Design', 'Photography', 'Technology', 'Nature'];

export const mockPins: Pin[] = Array.from({ length: 100 }, (_, i) => ({
  id: `pin-${i + 1}`,
  title: `Amazing Pin ${i + 1}`,
  description: `This is a beautiful pin about ${categories[i % categories.length].toLowerCase()}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
  imageUrl: `https://picsum.photos/seed/${i + 1}/${300 + (i % 3) * 100}/${400 + (i % 4) * 100}`,
  category: categories[i % categories.length],
  userId: mockUsers[i % mockUsers.length].id,
  user: mockUsers[i % mockUsers.length],
  likesCount: Math.floor(Math.random() * 1000),
  savesCount: Math.floor(Math.random() * 500),
  isLiked: Math.random() > 0.7,
  isSaved: Math.random() > 0.8,
  createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
  updatedAt: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
}));

// In-memory storage untuk likes dan saves
export const likesStore = new Set<string>();
export const savesStore = new Set<string>();

// Helper function untuk pagination
export function getPaginatedPins(
  page: number = 1,
  pageSize: number = 20,
  category?: string,
  search?: string
) {
  let filteredPins = [...mockPins];

  if (category) {
    filteredPins = filteredPins.filter(pin => pin.category === category);
  }

  if (search) {
    const searchLower = search.toLowerCase();
    filteredPins = filteredPins.filter(
      pin =>
        pin.title.toLowerCase().includes(searchLower) ||
        pin.description.toLowerCase().includes(searchLower)
    );
  }

  const totalCount = filteredPins.length;
  const totalPages = Math.ceil(totalCount / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const pins = filteredPins.slice(startIndex, endIndex);

  return {
    pins,
    pagination: {
      page,
      pageSize,
      totalPages,
      totalCount,
      hasNextPage: page < totalPages,
      nextPage: page < totalPages ? page + 1 : null,
    },
  };
}
