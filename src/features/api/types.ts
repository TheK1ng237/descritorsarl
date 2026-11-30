export type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  error?: string;
  message?: string;
};

export type ApiPage<T> = {
  data: T[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export type User = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon?: string | null;
  category: string;
  features: string[];
  order: number;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Reference = {
  id: string;
  slug: string;
  name: string;
  kind: string;
  detail: string;
  logo?: string | null;
  imageUrl?: string | null;
  order: number;
  isPublished: boolean;
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  excerpt?: string | null;
  content: string;
  coverImage?: string | null;
  locale: string;
  isPublished: boolean;
  publishedAt?: string | null;
  createdAt?: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  subject: string;
  message: string;
  locale: string;
  createdAt: string;
};

export type AuditLog = {
  id: string;
  actorId: string | null;
  actorName: string | null;
  actorEmail: string | null;
  action: string;
  resource: string;
  resourceId: string | null;
  createdAt: string;
};
