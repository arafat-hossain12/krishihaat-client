"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "./AuthProvider";
import { dashboardFor } from "@/lib/utils";
import type { Role } from "@/lib/types";

export function PageSkeleton() {
  return (
    <div className="container-page py-10">
      <div className="skeleton mb-6 h-8 w-64" />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="skeleton h-40" />
        <div className="skeleton h-40" />
        <div className="skeleton h-40" />
      </div>
    </div>
  );
}

// Waits for the session before deciding, so reloading a private page never
// bounces a logged-in user to /login. A wrong role is sent to its own dashboard.
export default function RequireAuth({
  roles,
  children,
  forbidden = false,
}: {
  roles?: Role[];
  children: React.ReactNode;
  forbidden?: boolean; // show a Forbidden page instead of redirecting a wrong role
}) {
  const { status, me, error, refreshMe } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const wrongRole = Boolean(roles && me && !roles.includes(me.role));

  useEffect(() => {
    if (status === "unauthenticated") router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    else if (wrongRole && me && !forbidden) router.replace(dashboardFor(me.role));
  }, [status, wrongRole, me, forbidden, router, pathname]);

  if (status === "loading" || status === "unauthenticated") return <PageSkeleton />;

  if (status === "error") {
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-md rounded-box border border-base-300 bg-base-100 p-8 text-center">
          <h2 className="text-xl font-bold">Could not load your account</h2>
          <p className="mt-2 text-sm opacity-70">{error}</p>
          <button className="btn btn-primary mt-5" onClick={() => refreshMe()}>Try again</button>
        </div>
      </div>
    );
  }

  if (wrongRole) {
    if (!forbidden) return <PageSkeleton />;
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-md rounded-box border border-base-300 bg-base-100 p-8 text-center">
          <h2 className="text-xl font-bold">403 · Forbidden</h2>
          <p className="mt-2 text-sm opacity-70">This page is only for {roles!.join(" / ")} accounts.</p>
          <Link href={me ? dashboardFor(me.role) : "/"} className="btn btn-primary mt-5">Go to my dashboard</Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
