import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { eq, desc, sql } from "drizzle-orm";
import { db } from "../db";
import { posts, type NewPost } from "../db/schema";

const app = new Hono();

// Enable CORS for frontend
app.use(
  "*",
  cors({
    origin: "http://localhost:3001",
    allowMethods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// Health check
app.get("/", (c) => c.json({ status: "ok", message: "TanStack API Server" }));

// GET all posts with pagination
app.get("/api/posts", async (c) => {
  const page = Number(c.req.query("page")) || 1;
  const limit = Number(c.req.query("limit")) || 10;
  const offset = (page - 1) * limit;

  try {
    const result = await db
      .select()
      .from(posts)
      .orderBy(desc(posts.createdAt))
      .limit(limit)
      .offset(offset);

    // Get total count for pagination
    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(posts);
    const total = Number(countResult[0].count);

    return c.json({
      data: result,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    return c.json({ error: "Failed to fetch posts" }, 500);
  }
});

// GET single post by ID
app.get("/api/posts/:id", async (c) => {
  const id = Number(c.req.param("id"));

  try {
    const result = await db.select().from(posts).where(eq(posts.id, id));

    if (result.length === 0) {
      return c.json({ error: "Post not found" }, 404);
    }

    return c.json(result[0]);
  } catch (error) {
    console.error("Error fetching post:", error);
    return c.json({ error: "Failed to fetch post" }, 500);
  }
});

// CREATE new post
app.post("/api/posts", async (c) => {
  try {
    const body = await c.req.json<NewPost>();

    if (!body.title || !body.body) {
      return c.json({ error: "Title and body are required" }, 400);
    }

    const result = await db
      .insert(posts)
      .values({
        title: body.title,
        body: body.body,
        userId: body.userId || 1,
      })
      .returning();

    return c.json(result[0], 201);
  } catch (error) {
    console.error("Error creating post:", error);
    return c.json({ error: "Failed to create post" }, 500);
  }
});

// UPDATE post
app.put("/api/posts/:id", async (c) => {
  const id = Number(c.req.param("id"));

  try {
    const body = await c.req.json<Partial<NewPost>>();

    const result = await db
      .update(posts)
      .set({
        ...(body.title && { title: body.title }),
        ...(body.body && { body: body.body }),
      })
      .where(eq(posts.id, id))
      .returning();

    if (result.length === 0) {
      return c.json({ error: "Post not found" }, 404);
    }

    return c.json(result[0]);
  } catch (error) {
    console.error("Error updating post:", error);
    return c.json({ error: "Failed to update post" }, 500);
  }
});

// DELETE post
app.delete("/api/posts/:id", async (c) => {
  const id = Number(c.req.param("id"));

  try {
    const result = await db.delete(posts).where(eq(posts.id, id)).returning();

    if (result.length === 0) {
      return c.json({ error: "Post not found" }, 404);
    }

    return c.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    return c.json({ error: "Failed to delete post" }, 500);
  }
});

const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});
