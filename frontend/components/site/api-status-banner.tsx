"use client";

import { useEffect, useState } from "react";

type ApiStatus = {
  active: boolean;
  message: string;
};

const initialStatus: ApiStatus = {
  active: false,
  message: "",
};

export function ApiStatusBanner() {
  const [status, setStatus] = useState(initialStatus);

  useEffect(() => {
    function handleStatus(event: Event) {
      const { active, message } = (event as CustomEvent<ApiStatus>).detail;
      setStatus({ active, message });
    }

    window.addEventListener("love21:api-status", handleStatus);
    return () => window.removeEventListener("love21:api-status", handleStatus);
  }, []);

  if (!status.active) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 top-0 z-[2147483647] border-b border-brand-sand bg-brand-light px-4 py-2 text-center text-sm font-medium text-brand-ink shadow-sm"
    >
      {status.message}
    </div>
  );
}
