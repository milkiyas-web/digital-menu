import { ZodError } from "zod";

import { badRequest, notFound, serverError } from "@/lib/api-response";
import { AppError, ValidationError } from "@/lib/errors";

export function toRouteErrorResponse(error: unknown) {
  if (error instanceof ValidationError) {
    return badRequest(error.message);
  }

  if (error instanceof ZodError) {
    return badRequest(error.issues[0]?.message ?? "Validation failed");
  }

  if (error instanceof AppError) {
    if (error.statusCode === 404) {
      return notFound(error.message);
    }

    if (error.statusCode === 400) {
      return badRequest(error.message);
    }

    return serverError(error.message);
  }

  return serverError();
}
