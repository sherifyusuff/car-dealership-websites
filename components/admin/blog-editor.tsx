"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Link,
  ImageIcon,
  Heading1,
  Heading2,
  Heading3,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Code,
  Undo,
  Redo,
  Eye,
  Edit,
  Save,
  X,
  ArrowLeft,
} from "lucide-react";
import { BlogPost } from "@/lib/data";

interface BlogEditorProps {
  post?: BlogPost | null;
  onSave: (post: Omit<BlogPost, "id">) => void;
  onCancel: () => void;
}

const categories = [
  "Car Reviews",
  "Buying Tips",
  "Maintenance",
  "Industry News",
  "Electric Vehicles",
  "Financing",
];

export function BlogEditor({ post, onSave, onCancel }: BlogEditorProps) {
  const [title, setTitle] = useState(post?.title || "");
  const [slug, setSlug] = useState(post?.slug || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [category, setCategory] = useState(post?.category || categories[0]);
  const [image, setImage] = useState(post?.image || "/images/cars/sedan-black.jpg");
  const [author, setAuthor] = useState(post?.author || "Alex Motors Team");
  const [status, setStatus] = useState<"draft" | "published">(
    post?.status || "draft"
  );
  const [isPreview, setIsPreview] = useState(false);

  const generateSlug = useCallback((text: string) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }, []);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!post) {
      setSlug(generateSlug(value));
    }
  };

  const insertFormatting = (tag: string, wrap = true) => {
    const textarea = document.getElementById("content-editor") as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);

    let newText = "";
    let cursorOffset = 0;

    switch (tag) {
      case "bold":
        newText = `**${selectedText || "bold text"}**`;
        cursorOffset = selectedText ? 0 : 2;
        break;
      case "italic":
        newText = `*${selectedText || "italic text"}*`;
        cursorOffset = selectedText ? 0 : 1;
        break;
      case "underline":
        newText = `<u>${selectedText || "underlined text"}</u>`;
        cursorOffset = selectedText ? 0 : 3;
        break;
      case "h1":
        newText = `\n# ${selectedText || "Heading 1"}\n`;
        cursorOffset = 3;
        break;
      case "h2":
        newText = `\n## ${selectedText || "Heading 2"}\n`;
        cursorOffset = 4;
        break;
      case "h3":
        newText = `\n### ${selectedText || "Heading 3"}\n`;
        cursorOffset = 5;
        break;
      case "ul":
        newText = `\n- ${selectedText || "List item"}\n- Item 2\n- Item 3\n`;
        cursorOffset = 3;
        break;
      case "ol":
        newText = `\n1. ${selectedText || "First item"}\n2. Second item\n3. Third item\n`;
        cursorOffset = 4;
        break;
      case "quote":
        newText = `\n> ${selectedText || "Quote text"}\n`;
        cursorOffset = 3;
        break;
      case "link":
        newText = `[${selectedText || "link text"}](https://example.com)`;
        cursorOffset = selectedText ? selectedText.length + 3 : 1;
        break;
      case "image":
        newText = `\n![${selectedText || "Alt text"}](/images/placeholder.jpg)\n`;
        cursorOffset = 2;
        break;
      case "code":
        newText = `\`\`\`\n${selectedText || "code here"}\n\`\`\``;
        cursorOffset = 4;
        break;
      case "left":
        newText = `<div style="text-align: left">${selectedText || "Left aligned"}</div>`;
        break;
      case "center":
        newText = `<div style="text-align: center">${selectedText || "Center aligned"}</div>`;
        break;
      case "right":
        newText = `<div style="text-align: right">${selectedText || "Right aligned"}</div>`;
        break;
      default:
        newText = selectedText;
    }

    const newContent =
      content.substring(0, start) + newText + content.substring(end);
    setContent(newContent);

    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + (wrap ? cursorOffset : newText.length);
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const handleSave = () => {
    if (!title || !content) {
      alert("Please fill in the title and content");
      return;
    }

    onSave({
      title,
      slug: slug || generateSlug(title),
      excerpt: excerpt || content.substring(0, 150) + "...",
      content,
      category,
      image,
      author,
      date: post?.date || new Date().toISOString().split("T")[0],
      readTime: `${Math.ceil(content.split(" ").length / 200)} min read`,
      status,
    });
  };

  const renderMarkdown = (text: string) => {
    let html = text
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')
      .replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/gim, "<em>$1</em>")
      .replace(/!\[(.*?)\]\((.*?)\)/gim, '<img src="$2" alt="$1" class="max-w-full h-auto my-4 rounded-lg" />')
      .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" class="text-primary underline">$1</a>')
      .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-primary pl-4 italic my-4">$1</blockquote>')
      .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
      .replace(/^(\d+)\. (.*$)/gim, '<li class="ml-4">$2</li>')
      .replace(/```([\s\S]*?)```/gim, '<pre class="bg-muted p-4 rounded-lg overflow-x-auto my-4"><code>$1</code></pre>')
      .replace(/`(.*?)`/gim, '<code class="bg-muted px-1 rounded">$1</code>')
      .replace(/\n/gim, "<br />");

    return html;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onCancel} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Posts
        </Button>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setIsPreview(!isPreview)}
            className="gap-2"
          >
            {isPreview ? (
              <>
                <Edit className="h-4 w-4" /> Edit
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" /> Preview
              </>
            )}
          </Button>
          <Button onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            {post ? "Update Post" : "Publish Post"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{isPreview ? "Preview" : "Content Editor"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isPreview && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="Enter post title..."
                      className="text-lg font-semibold"
                    />
                  </div>

                  <div className="border rounded-lg">
                    <div className="flex flex-wrap items-center gap-1 p-2 border-b bg-muted/50">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("bold")}
                        title="Bold"
                      >
                        <Bold className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("italic")}
                        title="Italic"
                      >
                        <Italic className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("underline")}
                        title="Underline"
                      >
                        <Underline className="h-4 w-4" />
                      </Button>
                      <div className="w-px h-6 bg-border mx-1" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("h1")}
                        title="Heading 1"
                      >
                        <Heading1 className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("h2")}
                        title="Heading 2"
                      >
                        <Heading2 className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("h3")}
                        title="Heading 3"
                      >
                        <Heading3 className="h-4 w-4" />
                      </Button>
                      <div className="w-px h-6 bg-border mx-1" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("ul")}
                        title="Bullet List"
                      >
                        <List className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("ol")}
                        title="Numbered List"
                      >
                        <ListOrdered className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("quote")}
                        title="Quote"
                      >
                        <Quote className="h-4 w-4" />
                      </Button>
                      <div className="w-px h-6 bg-border mx-1" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("link")}
                        title="Link"
                      >
                        <Link className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("image")}
                        title="Image"
                      >
                        <ImageIcon className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("code")}
                        title="Code Block"
                      >
                        <Code className="h-4 w-4" />
                      </Button>
                      <div className="w-px h-6 bg-border mx-1" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("left")}
                        title="Align Left"
                      >
                        <AlignLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("center")}
                        title="Align Center"
                      >
                        <AlignCenter className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => insertFormatting("right")}
                        title="Align Right"
                      >
                        <AlignRight className="h-4 w-4" />
                      </Button>
                    </div>
                    <Textarea
                      id="content-editor"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write your blog post content here... Use markdown for formatting."
                      className="min-h-[400px] border-0 rounded-none focus-visible:ring-0 resize-y font-mono text-sm"
                    />
                  </div>
                </>
              )}

              {isPreview && (
                <div className="prose prose-green max-w-none">
                  <h1 className="text-3xl font-bold mb-4">{title || "Untitled Post"}</h1>
                  <div
                    className="mt-4"
                    dangerouslySetInnerHTML={{
                      __html: renderMarkdown(content) || "<p class='text-muted-foreground'>No content yet...</p>",
                    }}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Post Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="slug">URL Slug</Label>
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="post-url-slug"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={status}
                  onValueChange={(v) => setStatus(v as "draft" | "published")}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="author">Author</Label>
                <Input
                  id="author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Author name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Featured Image URL</Label>
                <Input
                  id="image"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/images/blog/image.jpg"
                />
                {image && (
                  <div className="mt-2 rounded-lg overflow-hidden border">
                    <img
                      src={image || "/placeholder.svg"}
                      alt="Featured"
                      className="w-full h-32 object-cover"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Excerpt</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief description of the post (used in previews)..."
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
