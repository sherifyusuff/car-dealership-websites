import { NextResponse } from "next/server";
import {
  addFormSubmission,
  getFormSubmissions,
  markSubmissionAsRead,
  deleteSubmission,
} from "@/lib/store";
import type { FormSubmission } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    const submission: FormSubmission = {
      id: crypto.randomUUID(),
      type,
      data,
      createdAt: new Date().toISOString(),
      read: false,
    };

    addFormSubmission(submission);

    return NextResponse.json({ success: true, id: submission.id });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit form" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");

  // Simple token validation for admin access
  if (token !== "alex-motors-admin-2026") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const submissions = getFormSubmissions();
  return NextResponse.json({ submissions });
}

export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (token !== "alex-motors-admin-2026") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, action } = body;

    if (action === "markAsRead") {
      markSubmissionAsRead(id);
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to update submission" },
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

    const body = await request.json();
    const { id } = body;

    deleteSubmission(id);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete submission" },
      { status: 500 }
    );
  }
}
