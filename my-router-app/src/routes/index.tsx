import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div style={{ maxWidth: "800px" }}>
      <h1>Welcome to TanStack Demo</h1>
      <p style={{ fontSize: "1.1rem", color: "#666", lineHeight: 1.6 }}>
        This application demonstrates the TanStack ecosystem with:
      </p>

      <ul style={{ lineHeight: 2, marginTop: "1rem" }}>
        <li>
          <strong>TanStack Router</strong> - Type-safe file-based routing with
          search params
        </li>
        <li>
          <strong>TanStack Query</strong> - Data fetching and mutations with
          caching
        </li>
        <li>
          <strong>TanStack Form</strong> - Form state management with validation
        </li>
      </ul>

      <div style={{ marginTop: "2rem" }}>
        <Link
          to="/posts"
          search={{ page: 1, limit: 10 }}
          style={{
            display: "inline-block",
            padding: "0.75rem 1.5rem",
            backgroundColor: "#0070f3",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
          }}
        >
          View Posts Demo
        </Link>
      </div>
    </div>
  );
}
