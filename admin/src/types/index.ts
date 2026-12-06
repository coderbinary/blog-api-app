import type { RegisterOptions } from "react-hook-form";
import type { JSONContent } from "@tiptap/react";

export interface AdminAuthStatus {
  success: boolean;
  message: string;
  user?: {
    id: number;
    username: string;
  };
}

export interface LoginInfo {
  username: string;
  password: string;
}

export interface LoginValidator {
  username: RegisterOptions<LoginInfo, "username">;
  password: RegisterOptions<LoginInfo, "password">;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user: {
    id: number;
    username: string;
  };
}
export interface LogoutResponse {
  success: boolean;
  message: string;
}

export interface ContentProps {
  location: string | undefined;
}

export interface DialogProps {
  cancelLogout: () => void;
  confirmLogout: () => void;
}

export interface AdminStats {
  totalPosts: number;
  totalComments: number;
  totalUsers: number;
  totalCategories: number;
}

export interface DashboardPost {
  category: {
    name: string;
  };
  id: number,
  title: string;
  description: string | null;
  content: string;
  published: boolean;
  createdAt: Date;
  author: {
    username: string;
  };
}

export interface RecentPostsResponse {
  success: boolean,
  message: string,
  posts: DashboardPost[];
}

export interface DashboardStats {
  totalPosts: number,
  totalComments: number,
  totalCategories: number,
  totalUsers: number
}

interface Comment {
  id: number;
  body: string;
  createdAt: string,
  author: {
    username: string
  }
  post: {
    id: number,
    title: string
  }
}

export interface RecentCommentsResponse {
  success: boolean;
  comments: Comment[];
}

export interface CategoryResponse {
  success: boolean,
  categories: {
    id: number,
    name: string,
    }[]
}

export interface CreatePostInput {
  title: string;
  description?: string;
  coverImageUrl?: string;
  content: JSONContent;
  published?: boolean;
  categoryId: number;
}
export interface CreatePostResponse {
  success: boolean;
  message: string;
  post: {
    id: number;
    title: string;
    slug: string;
  };
}