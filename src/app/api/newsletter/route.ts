import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const subscribedEmails = new Set<string>();

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: unknown };
    const rawEmail = typeof body?.email === "string" ? body.email.trim() : "";

    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const normalized = rawEmail.toLowerCase();
    if (subscribedEmails.has(normalized)) {
      return NextResponse.json(
        { error: "This email is already subscribed." },
        { status: 409 },
      );
    }

    subscribedEmails.add(normalized);

    return NextResponse.json(
      { message: "You're on the list. Talk soon!" },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process subscription right now." },
      { status: 400 },
    );
  }
}
