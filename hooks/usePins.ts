import { useInfiniteQuery } from '@tanstack/react-query';
import { PinsResponse } from '@/types';

interface UsePinsOptions {
  category?: string;
  search?: string;
  pageSize?: number;
}

export function usePins({ category, search, pageSize = 20 }: UsePinsOptions = {}) {
  return useInfiniteQuery<PinsResponse>({
    queryKey: ['pins', { category, search, pageSize }],
    queryFn: async ({ pageParam = 1 }) => {
      const params = new URLSearchParams({
        page: String(pageParam),
        pageSize: String(pageSize),
      });

      if (category) params.append('category', category);
      if (search) params.append('search', search);

      const response = await fetch(`/api/pins?${params.toString()}`);

      if (!response.ok) {
        throw new Error('Failed to fetch pins');
      }

      return response.json();
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.pagination.nextPage,
  });
}
