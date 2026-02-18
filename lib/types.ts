export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  cover_image: string | null
  category_id: string | null
  author_id: string | null
  status: "draft" | "published"
  published_at: string | null
  created_at: string
  updated_at: string
  category?: Category
  author?: Profile
}

export interface Video {
  id: string
  title: string
  slug: string
  description: string | null
  youtube_id: string
  thumbnail_url: string | null
  category_id: string | null
  author_id: string | null
  status: "draft" | "published"
  published_at: string | null
  created_at: string
  updated_at: string
  category?: Category
  author?: Profile
}

export interface Profile {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: "admin" | "editor" | "viewer"
  created_at: string
  updated_at: string
}
