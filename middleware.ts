import { NextResponse } from "next/server";

// Clerk middleware removed. If you need custom middleware, add it here.
// No middleware is currently used.
export function middleware() {
  // No-op middleware
  return NextResponse.next();
}