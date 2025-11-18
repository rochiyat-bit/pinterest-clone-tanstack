export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  followersCount: number;
  followingCount: number;
  pinsCount: number;
  isFollowing?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

export interface UpdateProfileInput {
  username?: string;
  bio?: string;
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
