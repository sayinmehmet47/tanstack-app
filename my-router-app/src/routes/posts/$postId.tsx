import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@tanstack/react-store";
import { appStore, actions } from "../../store";
import { api, type Post } from "../../api";

export const Route = createFileRoute("/posts/$postId")({
  loader: async ({ params }): Promise<Post> => {
    return api.getPost(params.postId);
  },
  pendingComponent: () => (
    <div style={{ padding: "1rem" }}>Loading post...</div>
  ),
  errorComponent: ({ error, reset }) => (
    <div style={{ padding: "1rem", color: "red" }}>
      <h2>Error loading post</h2>
      <p>{error.message}</p>
      <button onClick={reset} style={{ marginRight: "0.5rem" }}>
        Try again
      </button>
      <Link to="/posts" search={{ page: 1, limit: 10 }}>
        Back to posts
      </Link>
    </div>
  ),
  component: PostDetail,
});

function PostDetail() {
  const post = Route.useLoaderData();
  const { postId } = Route.useParams();
  const isFavorite = useStore(appStore, (state) =>
    state.favorites.includes(post.id),
  );

  return (
    <div style={{ maxWidth: "800px" }}>
      <Link
        to="/posts"
        search={{ page: 1, limit: 10 }}
        style={{ color: "#0070f3", textDecoration: "none" }}
      >
        &larr; Back to posts
      </Link>

      <article style={{ marginTop: "1rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "0.5rem",
          }}
        >
          <h1 style={{ margin: 0 }}>{post.title}</h1>
          <button
            onClick={() => actions.toggleFavorite(post.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "1.5rem",
              padding: 0,
              color: isFavorite ? "#ffc107" : "#ccc",
            }}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isFavorite ? "★" : "☆"}
          </button>
        </div>
        <p style={{ color: "#666", fontSize: "0.9rem", marginBottom: "1rem" }}>
          Post #{postId} by User #{post.userId}
        </p>
        <p style={{ lineHeight: 1.6 }}>{post.body}</p>
      </article>
    </div>
  );
}
