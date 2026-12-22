"use client";

import { useEffect } from "react";

export default function AuthCallbackPage() {
  useEffect(() => {
    if (window.opener) {
      window.opener.postMessage(
        { type: "NEXORA_AUTH_SUCCESS" },
        window.location.origin,
      );
      window.close();
      return;
    }

    window.location.replace("/");
  }, []);

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6">
      <div className="text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-[#635bff]" />
        <p className="mt-4 text-sm font-medium text-slate-600">
          Completing sign-in...
        </p>
      </div>
    </main>
  );
}
