# Pinterest Clone - TanStack

A modern Pinterest clone built with **Next.js 15**, **TypeScript**, and the **TanStack** suite of libraries (Query, Form, Virtual).

## Features

- **Infinite Scroll Feed** - Browse pins with automatic pagination using TanStack Query
- **Optimistic Updates** - Like and save pins with instant UI feedback
- **Masonry Grid Layout** - Responsive Pinterest-style grid layout
- **Create Pins** - Form validation and submission with TanStack Form
- **Pin Details** - View full pin details with related information
- **User Profiles** - View user profiles with their pins
- **Search & Filter** - Search pins by keyword and filter by category
- **Type-Safe** - Full TypeScript support throughout the application

## Tech Stack

### Core
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework

### TanStack Libraries
- **@tanstack/react-query** - Data fetching, caching, and state management
- **@tanstack/react-query-devtools** - Developer tools for debugging queries
- **@tanstack/react-form** - Type-safe form management
- **@tanstack/react-virtual** - Virtual scrolling for performance

### Additional Libraries
- **zustand** - Lightweight state management
- **clsx** - Conditional className utility
- **date-fns** - Date formatting
- **lucide-react** - Icon library

## Project Structure

```
pinterest-clone-tanstack/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   ├── pins/            # Pin endpoints
│   │   └── users/           # User endpoints
│   ├── create/              # Create pin page
│   ├── pin/[id]/            # Pin detail page
│   ├── profile/[id]/        # User profile page
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page with infinite scroll
│   └── providers.tsx        # TanStack Query provider
├── components/              # React components
│   ├── layout/             # Layout components
│   │   ├── Navbar.tsx
│   │   └── CategoryBar.tsx
│   ├── pin/                # Pin-related components
│   │   ├── PinCard.tsx
│   │   └── MasonryGrid.tsx
│   └── ui/                 # Reusable UI components
│       ├── Button.tsx
│       └── Input.tsx
├── hooks/                   # Custom React hooks
│   ├── usePin.ts           # Single pin query
│   ├── usePins.ts          # Infinite pins query
│   ├── useCreatePin.ts     # Create pin mutation
│   ├── useLikePin.ts       # Like/unlike mutation
│   ├── useSavePin.ts       # Save/unsave mutation
│   └── useUser.ts          # User query
├── lib/                     # Utility libraries
│   ├── query-client.ts     # TanStack Query client config
│   └── mock-data.ts        # Mock data for demo
├── types/                   # TypeScript type definitions
│   ├── pin.ts
│   ├── user.ts
│   └── index.ts
└── utils/                   # Utility functions

```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/pinterest-clone-tanstack.git
cd pinterest-clone-tanstack
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## TanStack Integration

### TanStack Query

Used for data fetching, caching, and synchronization:

**Infinite Scroll Example:**
```typescript
// hooks/usePins.ts
export function usePins({ category, search, pageSize = 20 }) {
  return useInfiniteQuery<PinsResponse>({
    queryKey: ['pins', { category, search, pageSize }],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await fetch(`/api/pins?page=${pageParam}...`);
      return response.json();
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.pagination.nextPage,
  });
}
```

**Optimistic Updates Example:**
```typescript
// hooks/useLikePin.ts
export function useLikePin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (pinId) => fetch(`/api/pins/${pinId}/like`, { method: 'POST' }),
    onMutate: async (pinId) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['pin', pinId] });

      // Snapshot previous value
      const previousPin = queryClient.getQueryData(['pin', pinId]);

      // Optimistically update UI
      queryClient.setQueryData(['pin', pinId], (old) => ({
        ...old,
        likesCount: old.isLiked ? old.likesCount - 1 : old.likesCount + 1,
        isLiked: !old.isLiked,
      }));

      return { previousPin };
    },
    onError: (err, pinId, context) => {
      // Rollback on error
      queryClient.setQueryData(['pin', pinId], context?.previousPin);
    },
  });
}
```

### TanStack Form

Used for type-safe form management:

```typescript
// app/create/page.tsx
const form = useForm<CreatePinInput>({
  defaultValues: {
    title: '',
    description: '',
    imageUrl: '',
    category: 'Art',
  },
  onSubmit: async ({ value }) => {
    await createPin.mutateAsync(value);
    router.push('/');
  },
});
```

### TanStack Virtual

Virtual scrolling implementation ready to be integrated for optimal performance with large datasets.

## API Routes

The application uses Next.js API routes with mock data:

- `GET /api/pins` - Get paginated pins
- `POST /api/pins` - Create new pin
- `GET /api/pins/[id]` - Get pin details
- `PUT /api/pins/[id]` - Update pin
- `DELETE /api/pins/[id]` - Delete pin
- `POST /api/pins/[id]/like` - Like/unlike pin
- `POST /api/pins/[id]/save` - Save/unsave pin
- `GET /api/users/[id]` - Get user profile

## Key Features Explained

### Infinite Scroll

The homepage implements infinite scroll using TanStack Query's `useInfiniteQuery` and Intersection Observer API for automatic pagination.

### Optimistic Updates

Like and save actions use optimistic updates for instant UI feedback, with automatic rollback on error.

### Responsive Masonry Grid

The masonry grid layout automatically adjusts columns based on screen size:
- Mobile: 2 columns
- Tablet: 3 columns
- Desktop: 4 columns
- Large Desktop: 5 columns

### Type Safety

Full TypeScript integration with strict types for:
- API responses
- Form inputs
- Component props
- Query/mutation data

## Development Tools

- **React Query Devtools** - Inspect queries and mutations in development
- **TypeScript** - Catch errors at compile time
- **ESLint** - Code quality and consistency

## Performance Optimizations

- Image optimization with Next.js Image component
- Automatic code splitting with Next.js App Router
- Efficient data caching with TanStack Query
- Optimistic UI updates for better perceived performance
- Virtual scrolling ready for large datasets

## Future Enhancements

- [ ] Real authentication with NextAuth.js
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Image upload to cloud storage
- [ ] Real-time updates with WebSockets
- [ ] Comments and reactions
- [ ] Board organization
- [ ] Social features (follow/unfollow)
- [ ] Advanced search with filters
- [ ] PWA support
- [ ] Dark mode

## Learn More

### TanStack Documentation
- [TanStack Query](https://tanstack.com/query/latest)
- [TanStack Form](https://tanstack.com/form/latest)
- [TanStack Virtual](https://tanstack.com/virtual/latest)

### Next.js Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)

## License

MIT License - see LICENSE file for details

## Author

Built with love as a learning project to explore TanStack libraries.
