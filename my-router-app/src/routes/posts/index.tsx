import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "@tanstack/react-form";
import { useStore } from "@tanstack/react-store";
import { appStore, actions } from "../../store";
import { api, type Post, type PostsResponse } from "../../api";

type PostSearch = {
  page: number;
  limit: number;
};

export const Route = createFileRoute("/posts/")({
  validateSearch: (search): PostSearch => ({
    page: Number(search.page) || 1,
    limit: Number(search.limit) || 10,
  }),

  loaderDeps: ({ search: { page, limit } }) => ({ page, limit }),

  loader: async ({ deps: { page, limit } }): Promise<PostsResponse> => {
    return api.getPosts(page, limit);
  },

  pendingComponent: () => (
    <div style={{ padding: "1rem" }}>Loading posts...</div>
  ),

  errorComponent: ({ error, reset }) => (
    <div style={{ padding: "1rem", color: "red" }}>
      <h2>Error loading posts</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  ),

  component: PostsPage,
});

function PostsPage() {
  const { data: posts, pagination } = Route.useLoaderData();
  const { page, limit } = Route.useSearch();
  const navigate = Route.useNavigate();
  const router = useRouter();

  const createMutation = useMutation({
    mutationFn: api.createPost,
    onSuccess: () => {
      form.reset();
      router.invalidate();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: api.deletePost,
    onSuccess: () => {
      router.invalidate();
    },
  });

  const form = useForm({
    defaultValues: {
      title: "",
      body: "",
    },
    onSubmit: async ({ value }) => {
      createMutation.mutate(value);
    },
  });

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Create New Post</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        style={{ marginBottom: "2rem" }}
      >
        <div style={{ marginBottom: "0.5rem" }}>
          <form.Field
            name="title"
            validators={{
              onChange: ({ value }) =>
                value.length < 3 ? "Title must be at least 3 characters" : undefined,
            }}
          >
            {(field) => (
              <>
                <input
                  type="text"
                  placeholder="Title"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  style={{ width: "100%", padding: "0.5rem" }}
                />
                {field.state.meta.errors.length > 0 && (
                  <p style={{ color: "red", margin: "0.25rem 0" }}>
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <form.Field
            name="body"
            validators={{
              onChange: ({ value }) =>
                value.length < 10 ? "Body must be at least 10 characters" : undefined,
            }}
          >
            {(field) => (
              <>
                <textarea
                  placeholder="Body"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  style={{ width: "100%", padding: "0.5rem", minHeight: "80px" }}
                />
                {field.state.meta.errors.length > 0 && (
                  <p style={{ color: "red", margin: "0.25rem 0" }}>
                    {field.state.meta.errors.join(", ")}
                  </p>
                )}
              </>
            )}
          </form.Field>
        </div>
        <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
          {([canSubmit, isSubmitting]) => (
            <button type="submit" disabled={!canSubmit || createMutation.isPending}>
              {isSubmitting || createMutation.isPending ? "Creating..." : "Create Post"}
            </button>
          )}
        </form.Subscribe>
        {createMutation.isError && (
          <p style={{ color: "red" }}>{createMutation.error.message}</p>
        )}
        {createMutation.isSuccess && (
          <p style={{ color: "green" }}>Post created! (ID: {createMutation.data.id})</p>
        )}
      </form>

      <h2>Posts</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.map((post) => (
          <PostItem
            key={post.id}
            post={post}
            onDelete={() => deleteMutation.mutate(post.id)}
            isDeleting={deleteMutation.isPending}
          />
        ))}
      </ul>

      <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}>
        <button
          onClick={() => navigate({ search: { page: page - 1, limit } })}
          disabled={page <= 1}
        >
          Previous
        </button>

        <span>
          Page {page} of {pagination.totalPages} ({pagination.total} posts)
        </span>

        <button
          onClick={() => navigate({ search: { page: page + 1, limit } })}
          disabled={page >= pagination.totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

// Separate component to optimize re-renders with useStore
function PostItem({
  post,
  onDelete,
  isDeleting,
}: {
  post: Post;
  onDelete: () => void;
  isDeleting: boolean;
}) {
  const isFavorite = useStore(appStore, (state) =>
    state.favorites.includes(post.id),
  );

  return (
    <li
      style={{
        marginBottom: "0.75rem",
        padding: "0.75rem",
        border: "1px solid #eee",
        borderRadius: "4px",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
      }}
    >
      <button
        onClick={() => actions.toggleFavorite(post.id)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "1.2rem",
          padding: 0,
        }}
        title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {isFavorite ? "★" : "☆"}
      </button>

      <Link
        to="/posts/$postId"
        params={{ postId: String(post.id) }}
        style={{ flex: 1, color: "#0070f3", textDecoration: "none" }}
      >
        {post.title}
      </Link>

      <button
        onClick={onDelete}
        disabled={isDeleting}
        style={{
          padding: "0.25rem 0.5rem",
          backgroundColor: "#ff4444",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        {isDeleting ? "..." : "Delete"}
      </button>
    </li>
  );
}
