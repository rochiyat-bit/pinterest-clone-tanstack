export interface Pin {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  userId: string;
  user?: User;
  likesCount: number;
  savesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePinInput {
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  link?: string;
}

export interface UpdatePinInput {
  title?: string;
  description?: string;
  category?: string;
}

export interface PinsResponse {
  pins: Pin[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalCount: number;
    hasNextPage: boolean;
    nextPage: number | null;
  };
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  createdAt: string;
}
