import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Pin } from '@/types';

interface LikeResponse {
  id: string;
  likesCount: number;
  isLiked: boolean;
}

export function useLikePin() {
  const queryClient = useQueryClient();

  return useMutation<LikeResponse, Error, string>({
    mutationFn: async (pinId: string) => {
      const response = await fetch(`/api/pins/${pinId}/like`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to like/unlike pin');
      }

      return response.json();
    },
    // Optimistic update
    onMutate: async (pinId) => {
      // Cancel outgoing refetches untuk pin ini
      await queryClient.cancelQueries({ queryKey: ['pin', pinId] });

      // Snapshot nilai sebelumnya
      const previousPin = queryClient.getQueryData<Pin>(['pin', pinId]);

      // Optimistically update ke UI
      if (previousPin) {
        queryClient.setQueryData<Pin>(['pin', pinId], (old) => {
          if (!old) return old;
          return {
            ...old,
            likesCount: old.isLiked ? old.likesCount - 1 : old.likesCount + 1,
            isLiked: !old.isLiked,
          };
        });
      }

      // Juga update pins list jika ada
      queryClient.setQueriesData<{ pages: any[] }>(
        { queryKey: ['pins'] },
        (old) => {
          if (!old) return old;
          return {
            ...old,
            pages: old.pages.map((page) => ({
              ...page,
              pins: page.pins.map((pin: Pin) =>
                pin.id === pinId
                  ? {
                      ...pin,
                      likesCount: pin.isLiked ? pin.likesCount - 1 : pin.likesCount + 1,
                      isLiked: !pin.isLiked,
                    }
                  : pin
              ),
            })),
          };
        }
      );

      return { previousPin };
    },
    // Rollback on error
    onError: (err, pinId, context) => {
      if (context?.previousPin) {
        queryClient.setQueryData(['pin', pinId], context.previousPin);
      }
    },
    // Refetch after mutation
    onSettled: (data, error, pinId) => {
      queryClient.invalidateQueries({ queryKey: ['pin', pinId] });
      queryClient.invalidateQueries({ queryKey: ['pins'] });
    },
  });
}
