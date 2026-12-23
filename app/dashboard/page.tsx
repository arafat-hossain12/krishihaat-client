"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { dashboardFor } from "@/lib/utils";

export default function DashboardIndex() {
  const { me } = useAuth();
  const router = useRouter();
  useEffect(() => { if (me) router.replace(dashboardFor(me.role)); }, [me, router]);
  return <div className="skeleton h-40 w-full" />;
}
