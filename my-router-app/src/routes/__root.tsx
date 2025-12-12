import {
  Link,
  Outlet,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import { useStore } from "@tanstack/react-store";
import type { QueryClient } from "@tanstack/react-query";
import { appStore, actions } from "../store";

// Define router context type
interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const theme = useStore(appStore, (state) => state.theme);
  const favoritesCount = useStore(appStore, (state) => state.favorites.length);

  const isDark = theme === "dark";

  return (
    <div
      style={{
        fontFamily: "system-ui, sans-serif",
        backgroundColor: isDark ? "#1a1a1a" : "#fff",
        color: isDark ? "#fff" : "#333",
        minHeight: "100vh",
        transition: "background-color 0.3s, color 0.3s",
      }}
    >
      <nav
        style={{
          padding: "1rem",
          display: "flex",
          gap: "1rem",
          fontSize: "1.1rem",
          borderBottom: `1px solid ${isDark ? "#333" : "#eee"}`,
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          activeProps={{ style: { fontWeight: "bold", color: "#0070f3" } }}
          activeOptions={{ exact: true }}
          style={{ textDecoration: "none", color: isDark ? "#fff" : "#333" }}
        >
          Home
        </Link>
        <Link
          to="/about"
          activeProps={{ style: { fontWeight: "bold", color: "#0070f3" } }}
          style={{ textDecoration: "none", color: isDark ? "#fff" : "#333" }}
        >
          About
        </Link>
        <Link
          to="/posts"
          search={{ page: 1, limit: 10 }}
          activeProps={{ style: { fontWeight: "bold", color: "#0070f3" } }}
          style={{ textDecoration: "none", color: isDark ? "#fff" : "#333" }}
        >
          Posts
          {favoritesCount > 0 && (
            <span
              style={{
                marginLeft: "0.5rem",
                backgroundColor: "#0070f3",
                color: "#fff",
                borderRadius: "50%",
                padding: "0.1rem 0.4rem",
                fontSize: "0.8rem",
              }}
            >
              {favoritesCount}
            </span>
          )}
        </Link>

        <div style={{ marginLeft: "auto" }}>
          <button
            onClick={actions.toggleTheme}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: isDark ? "#333" : "#f0f0f0",
              color: isDark ? "#fff" : "#333",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </nav>
      <main style={{ padding: "1rem" }}>
        <Outlet />
      </main>
      <TanStackRouterDevtools position="bottom-right" />
    </div>
  );
}

function NotFound() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/" style={{ color: "#0070f3" }}>
        Go back home
      </Link>
    </div>
  );
}

function ErrorComponent({ error }: { error: Error }) {
  return (
    <div style={{ padding: "2rem", textAlign: "center", color: "red" }}>
      <h1>Something went wrong!</h1>
      <p>{error.message}</p>
      <Link to="/" style={{ color: "#0070f3" }}>
        Go back home
      </Link>
    </div>
  );
}
