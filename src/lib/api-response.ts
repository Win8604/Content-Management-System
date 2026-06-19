import { NextResponse } from "next/server";

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown;
}

export function ok<T>(data: T, message = "Success", status = 200) {
  return NextResponse.json<ApiResponse<T>>(
    { success: true, message, data },
    { status }
  );
}

export function created<T>(data: T, message = "Created") {
  return ok(data, message, 201);
}

export function badRequest(message = "Bad Request", errors?: unknown) {
  return NextResponse.json<ApiResponse>(
    { success: false, message, errors },
    { status: 400 }
  );
}

export function unauthorized(message = "Unauthorized") {
  return NextResponse.json<ApiResponse>(
    { success: false, message },
    { status: 401 }
  );
}

export function forbidden(message = "Forbidden") {
  return NextResponse.json<ApiResponse>(
    { success: false, message },
    { status: 403 }
  );
}

export function notFound(message = "Not Found") {
  return NextResponse.json<ApiResponse>(
    { success: false, message },
    { status: 404 }
  );
}

export function serverError(message = "Internal Server Error", error?: unknown) {
  console.error("[serverError]", message, error);
  return NextResponse.json<ApiResponse>(
    { success: false, message },
    { status: 500 }
  );
}