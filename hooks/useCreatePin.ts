import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreatePinInput, Pin } from '@/types';

export function useCreatePin() {
  const queryClient = useQueryClient();

  return useMutation<Pin, Error, CreatePinInput>({
    mutationFn: async (newPin: CreatePinInput) => {
      const response = await fetch('/api/pins', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPin),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create pin');
      }

      return response.json();
    },
    onSuccess: () => {
      // Invalidate dan refetch pins query
      queryClient.invalidateQueries({ queryKey: ['pins'] });
    },
  });
}
