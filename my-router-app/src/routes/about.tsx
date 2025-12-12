import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div style={{ maxWidth: "800px" }}>
      <h1>About This Demo</h1>
      <p style={{ lineHeight: 1.6, color: "#666" }}>
        This is a demonstration application showcasing the powerful TanStack
        ecosystem for building modern React applications.
      </p>

      <h2 style={{ marginTop: "2rem" }}>Features Demonstrated</h2>
      <ul style={{ lineHeight: 2 }}>
        <li>File-based routing with type-safe navigation</li>
        <li>Search params with validation and defaults</li>
        <li>Data loading with loaders and loaderDeps</li>
        <li>Pending and error states for routes</li>
        <li>Mutations with TanStack Query</li>
        <li>Form handling with TanStack Form</li>
        <li>Router context for sharing QueryClient</li>
      </ul>

      <h2 style={{ marginTop: "2rem" }}>Links</h2>
      <ul style={{ lineHeight: 2 }}>
        <li>
          <a
            href="https://tanstack.com/router"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#0070f3" }}
          >
            TanStack Router Documentation
          </a>
        </li>
        <li>
          <a
            href="https://tanstack.com/query"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#0070f3" }}
          >
            TanStack Query Documentation
          </a>
        </li>
        <li>
          <a
            href="https://tanstack.com/form"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#0070f3" }}
          >
            TanStack Form Documentation
          </a>
        </li>
      </ul>
    </div>
  );
}
