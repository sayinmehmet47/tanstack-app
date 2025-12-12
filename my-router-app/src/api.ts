// API configuration
export const API_URL = "http://localhost:3000";

// Type definitions
export type Post = {
  id: number;
  title: string;
  body: string;
  userId: number | null;
  createdAt: string | null;
};

export type PostsResponse = {
  data: Post[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

// API functions
export const api = {
  // Get all posts with pagination
  getPosts: async (page: number, limit: number): Promise<PostsResponse> => {
    const res = await fetch(
      `${API_URL}/api/posts?page=${page}&limit=${limit}`
    );
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
  },

  // Get single post
  getPost: async (id: string): Promise<Post> => {
    const res = await fetch(`${API_URL}/api/posts/${id}`);
    if (!res.ok) throw new Error("Post not found");
    return res.json();
  },

  // Create post
  createPost: async (data: { title: string; body: string }): Promise<Post> => {
    const res = await fetch(`${API_URL}/api/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, userId: 1 }),
    });
    if (!res.ok) throw new Error("Failed to create post");
    return res.json();
  },

  // Update post
  updatePost: async (
    id: number,
    data: { title?: string; body?: string }
  ): Promise<Post> => {
    const res = await fetch(`${API_URL}/api/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update post");
    return res.json();
  },

  // Delete post
  deletePost: async (id: number): Promise<void> => {
    const res = await fetch(`${API_URL}/api/posts/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete post");
  },
};
