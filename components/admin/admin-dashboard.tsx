"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Car,
  FileText,
  MessageSquare,
  Mail,
  Users,
  LogOut,
  Bell,
  PenSquare,
  Trash2,
  Eye,
  Check,
} from "lucide-react";
import { FormSubmissionsTab } from "./form-submissions-tab";
import { BlogManagementTab } from "./blog-management-tab";
import type { FormSubmission, BlogPost } from "@/lib/data";

interface AdminDashboardProps {
  token: string;
  onLogout: () => void;
}

export function AdminDashboard({ token, onLogout }: AdminDashboardProps) {
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [submissionsRes, blogRes] = await Promise.all([
        fetch(`/api/forms?token=${token}`),
        fetch(`/api/blog?token=${token}`),
      ]);

      if (submissionsRes.ok) {
        const data = await submissionsRes.json();
        setSubmissions(data.submissions || []);
      }

      if (blogRes.ok) {
        const data = await blogRes.json();
        setBlogPosts(data.posts || []);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const unreadCount = submissions.filter((s) => !s.read).length;
  const contactCount = submissions.filter((s) => s.type === "contact").length;
  const quoteCount = submissions.filter((s) => s.type === "quote").length;
  const newsletterCount = submissions.filter((s) => s.type === "newsletter").length;

  const stats = [
    {
      icon: MessageSquare,
      label: "Total Submissions",
      value: submissions.length,
      color: "text-blue-500",
    },
    {
      icon: Bell,
      label: "Unread",
      value: unreadCount,
      color: "text-red-500",
    },
    {
      icon: Mail,
      label: "Contact Forms",
      value: contactCount,
      color: "text-green-500",
    },
    {
      icon: FileText,
      label: "Blog Posts",
      value: blogPosts.length,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Car className="h-6 w-6" />
              </div>
              <div>
                <h1 className="font-serif text-xl font-bold">Alex Motors</h1>
                <p className="text-sm opacity-70">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {unreadCount > 0 && (
                <div className="flex items-center gap-2 bg-primary-foreground/20 px-3 py-1.5 rounded-full">
                  <Bell className="h-4 w-4" />
                  <span className="text-sm">{unreadCount} new</span>
                </div>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
                className="text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="submissions">
              Submissions
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="blog">Blog Management</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                          <stat.icon className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-foreground">
                            {stat.value}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {stat.label}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <p className="text-muted-foreground">Loading...</p>
                  ) : submissions.length === 0 ? (
                    <p className="text-muted-foreground">No submissions yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {submissions.slice(0, 5).map((submission) => (
                        <div
                          key={submission.id}
                          className="flex items-center justify-between py-3 border-b border-border last:border-0"
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                submission.read ? "bg-muted" : "bg-primary"
                              }`}
                            />
                            <div>
                              <p className="font-medium text-foreground capitalize">
                                {submission.type} Submission
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {submission.data.email ||
                                  submission.data.name ||
                                  "Anonymous"}
                              </p>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(submission.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => setActiveTab("blog")}
                    >
                      <PenSquare className="h-4 w-4 mr-2" />
                      Create New Blog Post
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start bg-transparent"
                      onClick={() => setActiveTab("submissions")}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View All Submissions
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Submission Types</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Contact Forms</span>
                        <Badge variant="secondary">{contactCount}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Quote Requests</span>
                        <Badge variant="secondary">{quoteCount}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Newsletter Signups</span>
                        <Badge variant="secondary">{newsletterCount}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Submissions Tab */}
          <TabsContent value="submissions">
            <FormSubmissionsTab
              token={token}
              submissions={submissions}
              onUpdate={fetchData}
            />
          </TabsContent>

          {/* Blog Management Tab */}
          <TabsContent value="blog">
            <BlogManagementTab
              token={token}
              blogPosts={blogPosts}
              onUpdate={fetchData}
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
