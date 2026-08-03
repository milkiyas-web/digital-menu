import { NextResponse } from "next/server";

type ApiPayload<T> = {
  success: boolean;
  message: string;
  data?: T;
};

function jsonResponse<T>(payload: ApiPayload<T>, status: number) {
  return NextResponse.json(payload, { status });
}

export function success<T>(
  message: string,
  data: T,
  extras?: Record<string, unknown>,
  status = 200,
) {
  return NextResponse.json({ success: true, message, data, ...extras }, { status });
}

export function created<T>(message: string, data: T) {
  return jsonResponse({ success: true, message, data }, 201);
}

export function badRequest(message: string) {
  return jsonResponse({ success: false, message }, 400);
}

export function notFound(message: string) {
  return jsonResponse({ success: false, message }, 404);
}

export function serverError(message = "Something went wrong") {
  return jsonResponse({ success: false, message }, 500);
}
