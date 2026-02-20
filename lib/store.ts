import type { BlogPost, FormSubmission } from "./data";

// Simple in-memory store for demo purposes
// In production, this would be backed by a database

let blogPostsStore: BlogPost[] = [];
let formSubmissionsStore: FormSubmission[] = [];
let adminToken = "elite-motors-admin-2026"; // Demo token

export function getBlogPosts(): BlogPost[] {
  return blogPostsStore;
}

export function setBlogPosts(posts: BlogPost[]): void {
  blogPostsStore = posts;
}

export function addBlogPost(post: BlogPost): void {
  blogPostsStore.unshift(post);
}

export function updateBlogPost(id: string, updates: Partial<BlogPost>): void {
  const index = blogPostsStore.findIndex((p) => p.id === id);
  if (index !== -1) {
    blogPostsStore[index] = { ...blogPostsStore[index], ...updates };
  }
}

export function deleteBlogPost(id: string): void {
  blogPostsStore = blogPostsStore.filter((p) => p.id !== id);
}

export function getFormSubmissions(): FormSubmission[] {
  return formSubmissionsStore;
}

export function addFormSubmission(submission: FormSubmission): void {
  formSubmissionsStore.unshift(submission);
}

export function markSubmissionAsRead(id: string): void {
  const submission = formSubmissionsStore.find((s) => s.id === id);
  if (submission) {
    submission.read = true;
  }
}

export function deleteSubmission(id: string): void {
  formSubmissionsStore = formSubmissionsStore.filter((s) => s.id !== id);
}

export function validateAdminToken(token: string): boolean {
  return token === adminToken;
}

export function getUnreadCount(): number {
  return formSubmissionsStore.filter((s) => !s.read).length;
}
