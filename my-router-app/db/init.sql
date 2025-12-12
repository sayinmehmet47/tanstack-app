-- Create posts table
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  user_id INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed with sample data
INSERT INTO posts (title, body, user_id) VALUES
  ('Getting Started with TanStack', 'TanStack provides a powerful set of tools for building modern web applications. This includes Router, Query, Form, and Store.', 1),
  ('Understanding React Server Components', 'React Server Components allow you to render components on the server, reducing the amount of JavaScript sent to the client.', 1),
  ('Database Best Practices', 'When working with databases, always use parameterized queries to prevent SQL injection attacks.', 2),
  ('TypeScript Tips and Tricks', 'TypeScript helps catch errors at compile time. Use strict mode for the best experience.', 2),
  ('Building REST APIs with Hono', 'Hono is a lightweight, fast web framework that works on any JavaScript runtime.', 1),
  ('Drizzle ORM Overview', 'Drizzle is a TypeScript ORM that is lightweight and provides excellent type safety.', 3),
  ('Docker for Development', 'Docker makes it easy to run databases and other services locally without installing them directly.', 1),
  ('State Management Patterns', 'Client state and server state should be managed differently. TanStack Query handles server state, while TanStack Store handles client state.', 2),
  ('Form Validation Strategies', 'TanStack Form provides built-in validation that runs on change, blur, or submit.', 3),
  ('Routing in Modern Apps', 'File-based routing with TanStack Router provides type-safe navigation and search params.', 1),
  ('PostgreSQL Performance Tips', 'Use indexes on frequently queried columns and analyze your query plans regularly.', 2),
  ('API Design Principles', 'REST APIs should be stateless, use proper HTTP methods, and return appropriate status codes.', 3);
