import { useQuery } from '@tanstack/react-query';
import { Pin } from '@/types';

export function usePin(pinId: string) {
  return useQuery<Pin>({
    queryKey: ['pin', pinId],
    queryFn: async () => {
      const response = await fetch(`/api/pins/${pinId}`);

      if (!response.ok) {
        throw new Error('Failed to fetch pin');
      }

      return response.json();
    },
    enabled: !!pinId,
  });
}
