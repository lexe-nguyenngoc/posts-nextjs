type ActionResponse<T = null> = {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    details?: Record<string, string[]>;
  };
  status?: number;
};

interface Credentials {
  email: string;
  password: string;
}

interface Pagination {
  page: number;
  limit: number;
}

interface RouteParams {
  params: Promise<Record<string, string>>;
  searchParams: Promise<Record<string, string>>;
}

interface UserInfo {
  id: string;
  email: string;
  username: string;
}

interface SessionInfo {
  id: string;
  email: string;
  name: string;
}

interface FilterOption {
  value: string;
  label: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  author: UserInfo;
}
