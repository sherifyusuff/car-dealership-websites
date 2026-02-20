"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Mail,
  Phone,
  Eye,
  Trash2,
  Search,
  MessageSquare,
  FileText,
  Car,
  Send,
  Check,
  Archive,
  RefreshCw,
} from "lucide-react";
import type { FormSubmission } from "@/lib/data";

interface FormSubmissionsTabProps {
  token: string;
  submissions: FormSubmission[];
  onUpdate: () => void;
}

export function FormSubmissionsTab({
  token,
  submissions,
  onUpdate,
}: FormSubmissionsTabProps) {
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesType = filterType === "all" || sub.type === filterType;
    const matchesSearch =
      searchQuery === "" ||
      (sub.data.name?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      (sub.data.email?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
      (sub.data.message?.toLowerCase() || "").includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "contact":
        return <MessageSquare className="h-4 w-4" />;
      case "quote":
        return <FileText className="h-4 w-4" />;
      case "negotiation":
        return <Car className="h-4 w-4" />;
      case "newsletter":
        return <Send className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "contact":
        return <Badge variant="outline" className="border-blue-500 text-blue-600">Contact</Badge>;
      case "quote":
        return <Badge variant="outline" className="border-purple-500 text-purple-600">Quote</Badge>;
      case "negotiation":
        return <Badge variant="outline" className="border-primary text-primary">Negotiation</Badge>;
      case "newsletter":
        return <Badge variant="outline" className="border-orange-500 text-orange-600">Newsletter</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const handleMarkAsRead = async (id: string) => {
    setIsUpdating(true);
    try {
      await fetch(`/api/forms?token=${token}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, read: true }),
      });
      onUpdate();
    } catch (error) {
      console.error("Error marking as read:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsUpdating(true);
    try {
      await fetch(`/api/forms?token=${token}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      onUpdate();
    } catch (error) {
      console.error("Error deleting submission:", error);
    } finally {
      setIsUpdating(false);
      setDeleteConfirm(null);
    }
  };

  const stats = {
    total: submissions.length,
    unread: submissions.filter((s) => !s.read).length,
    contact: submissions.filter((s) => s.type === "contact").length,
    quote: submissions.filter((s) => s.type === "quote").length,
    negotiation: submissions.filter((s) => s.type === "negotiation").length,
    newsletter: submissions.filter((s) => s.type === "newsletter").length,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-500">{stats.unread}</p>
            <p className="text-xs text-muted-foreground">Unread</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{stats.contact}</p>
            <p className="text-xs text-muted-foreground">Contact</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{stats.quote}</p>
            <p className="text-xs text-muted-foreground">Quotes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{stats.negotiation}</p>
            <p className="text-xs text-muted-foreground">Negotiations</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{stats.newsletter}</p>
            <p className="text-xs text-muted-foreground">Newsletter</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle>Form Submissions</CardTitle>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onUpdate}
                disabled={isUpdating}
                className="bg-transparent"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isUpdating ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-[200px]"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="contact">Contact</SelectItem>
                  <SelectItem value="quote">Quote</SelectItem>
                  <SelectItem value="negotiation">Negotiation</SelectItem>
                  <SelectItem value="newsletter">Newsletter</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Status</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Name/Email</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubmissions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No submissions found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredSubmissions.map((submission) => (
                    <TableRow key={submission.id} className={!submission.read ? "bg-primary/5" : ""}>
                      <TableCell>
                        <div
                          className={`w-2 h-2 rounded-full ${
                            submission.read ? "bg-muted-foreground" : "bg-primary"
                          }`}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getTypeIcon(submission.type)}
                          {getTypeBadge(submission.type)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{submission.data.name || "Anonymous"}</p>
                          <p className="text-sm text-muted-foreground">{submission.data.email || "No email"}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-muted-foreground">
                          {new Date(submission.createdAt).toLocaleDateString()}
                        </p>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedSubmission(submission);
                              if (!submission.read) {
                                handleMarkAsRead(submission.id);
                              }
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {!submission.read && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleMarkAsRead(submission.id)}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteConfirm(submission.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* View Submission Dialog */}
      <Dialog open={!!selectedSubmission} onOpenChange={() => setSelectedSubmission(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedSubmission && getTypeIcon(selectedSubmission.type)}
              {selectedSubmission?.type.charAt(0).toUpperCase() + (selectedSubmission?.type.slice(1) || "")} Submission
            </DialogTitle>
          </DialogHeader>
          {selectedSubmission && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {selectedSubmission.data.name && (
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium">{selectedSubmission.data.name}</p>
                  </div>
                )}
                {selectedSubmission.data.email && (
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {selectedSubmission.data.email}
                    </p>
                  </div>
                )}
                {selectedSubmission.data.phone && (
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium flex items-center gap-1">
                      <Phone className="h-4 w-4" />
                      {selectedSubmission.data.phone}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">
                    {new Date(selectedSubmission.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {selectedSubmission.data.carId && (
                <div>
                  <p className="text-sm text-muted-foreground">Related Car</p>
                  <p className="font-medium">{selectedSubmission.data.carName || selectedSubmission.data.carId}</p>
                </div>
              )}

              {selectedSubmission.data.message && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Message</p>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="whitespace-pre-wrap">{selectedSubmission.data.message}</p>
                  </div>
                </div>
              )}

              {/* Show all other data fields */}
              {Object.entries(selectedSubmission.data).map(([key, value]) => {
                if (["name", "email", "phone", "message", "carId", "carName"].includes(key)) return null;
                return (
                  <div key={key}>
                    <p className="text-sm text-muted-foreground capitalize">{key.replace(/_/g, " ")}</p>
                    <p className="font-medium">{String(value)}</p>
                  </div>
                );
              })}

              <div className="flex items-center justify-end gap-2 pt-4 border-t">
                {selectedSubmission.data.email && (
                  <Button
                    onClick={() => {
                      window.location.href = `mailto:${selectedSubmission.data.email}`;
                    }}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Reply via Email
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Submission</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this submission? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
