import { NextResponse } from "next/server";
import {
  getBlogPosts,
  setBlogPosts,
  addBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from "@/lib/store";
import { blogPosts as initialBlogPosts, type BlogPost } from "@/lib/data";

// Initialize with sample data if empty
function initializeBlogPosts() {
  const posts = getBlogPosts();
  if (posts.length === 0) {
    setBlogPosts([...initialBlogPosts]);
  }
}

export async function GET(request: Request) {
  initializeBlogPosts();

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  const posts = getBlogPosts();

  if (slug) {
    const post = posts.find((p) => p.slug === slug);
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json({ post });
  }

  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (token !== "alex-motors-admin-2026") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    initializeBlogPosts();

    const body = await request.json();
    const { title, content, excerpt, category, image } = body;

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newPost: BlogPost = {
      id: crypto.randomUUID(),
      title,
      slug,
      content,
      excerpt,
      category,
      image: image || "/images/cars/sedan-black.jpg",
      author: "Alex Motors",
      publishedAt: new Date().toISOString().split("T")[0],
      readTime: Math.ceil(content.split(/\s+/).length / 200),
    };

    addBlogPost(newPost);

    return NextResponse.json({ success: true, post: newPost });
  } catch {
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (token !== "alex-motors-admin-2026") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    initializeBlogPosts();

    const body = await request.json();
    const { id, ...updates } = body;

    if (updates.title) {
      updates.slug = updates.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    }

    if (updates.content) {
      updates.readTime = Math.ceil(updates.content.split(/\s+/).length / 200);
    }

    updateBlogPost(id, updates);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to update post" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (token !== "alex-motors-admin-2026") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    initializeBlogPosts();

    const body = await request.json();
    const { id } = body;

    deleteBlogPost(id);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete post" },
      { status: 500 }
    );
  }
}
