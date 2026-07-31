"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      richColors
      closeButton
      expand={false}
      toastOptions={{
        style: {
          borderRadius: "18px",
          border: "1px solid rgba(255,255,255,0.24)",
          boxShadow: "0 20px 45px rgba(0,0,0,0.18)",
        },
      }}
    />
  );
}