import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Pin } from '@/types';

interface SaveResponse {
  id: string;
  savesCount: number;
  isSaved: boolean;
}

export function useSavePin() {
  const queryClient = useQueryClient();

  return useMutation<SaveResponse, Error, string>({
    mutationFn: async (pinId: string) => {
      const response = await fetch(`/api/pins/${pinId}/save`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to save/unsave pin');
      }

      return response.json();
    },
    // Optimistic update
    onMutate: async (pinId) => {
      await queryClient.cancelQueries({ queryKey: ['pin', pinId] });

      const previousPin = queryClient.getQueryData<Pin>(['pin', pinId]);

      if (previousPin) {
        queryClient.setQueryData<Pin>(['pin', pinId], (old) => {
          if (!old) return old;
          return {
            ...old,
            savesCount: old.isSaved ? old.savesCount - 1 : old.savesCount + 1,
            isSaved: !old.isSaved,
          };
        });
      }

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
                      savesCount: pin.isSaved ? pin.savesCount - 1 : pin.savesCount + 1,
                      isSaved: !pin.isSaved,
                    }
                  : pin
              ),
            })),
          };
        }
      );

      return { previousPin };
    },
    onError: (err, pinId, context) => {
      if (context?.previousPin) {
        queryClient.setQueryData(['pin', pinId], context.previousPin);
      }
    },
    onSettled: (data, error, pinId) => {
      queryClient.invalidateQueries({ queryKey: ['pin', pinId] });
      queryClient.invalidateQueries({ queryKey: ['pins'] });
    },
  });
}
