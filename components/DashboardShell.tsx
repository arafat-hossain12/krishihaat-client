"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiBox, FiChevronsLeft, FiChevronsRight, FiCreditCard, FiDollarSign, FiGrid, FiHome, FiLayers, FiPlusSquare, FiShoppingBag, FiUser, FiUsers } from "react-icons/fi";
import { GiWheat } from "react-icons/gi";
import { useAuth } from "./AuthProvider";

const menus = {
  user: [
    { href: "/dashboard/user", label: "Overview", icon: FiGrid },
    { href: "/dashboard/user/orders", label: "My Orders", icon: FiShoppingBag },
    { href: "/dashboard/user/payments", label: "Payments", icon: FiCreditCard },
    { href: "/dashboard/profile", label: "Profile", icon: FiUser },
  ],
  operator: [
    { href: "/dashboard/operator", label: "Overview", icon: FiGrid },
    { href: "/dashboard/operator/add-batch", label: "Add Batch", icon: FiPlusSquare },
    { href: "/dashboard/operator/my-batches", label: "My Batches", icon: FiBox },
    { href: "/dashboard/profile", label: "Profile", icon: FiUser },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: FiGrid },
    { href: "/dashboard/admin/crops", label: "Crops", icon: GiWheat },
    { href: "/dashboard/admin/users", label: "Users", icon: FiUsers },
    { href: "/dashboard/admin/batches", label: "All Batches", icon: FiLayers },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: FiDollarSign },
    { href: "/dashboard/profile", label: "Profile", icon: FiUser },
  ],
};

const roleLabel = { user: "User", operator: "Operator", admin: "Admin" };

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { me } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const items = me ? menus[me.role] : [];

  useEffect(() => {
    try { setCollapsed(localStorage.getItem("kh-sidebar") === "1"); } catch {}
  }, []);
  const toggle = () => {
    setCollapsed((c) => {
      try { localStorage.setItem("kh-sidebar", c ? "0" : "1"); } catch {}
      return !c;
    });
  };

  const isActive = (href: string) => (href.split("/").length <= 3 ? pathname === href : pathname.startsWith(href));

  return (
    <div className="bg-base-200/50">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-base-300 bg-base-100 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="btn btn-ghost btn-sm hidden lg:inline-flex" aria-label="Collapse sidebar">
            {collapsed ? <FiChevronsRight /> : <FiChevronsLeft />}
          </button>
          <Link href="/" className="btn btn-ghost btn-sm"><FiHome /> Back to Home</Link>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-bold leading-tight">{me?.name}</p>
            <p className="text-xs font-semibold text-primary">{me ? roleLabel[me.role] : ""}</p>
          </div>
          <div className="avatar">
            <div className="w-9 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
              {me?.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={me.image} alt={me.name} referrerPolicy="no-referrer" />
              ) : (
                <span className="grid h-full w-full place-items-center bg-primary text-sm font-bold text-primary-content">{(me?.name || "U").charAt(0).toUpperCase()}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={`grid min-h-[calc(100vh-8rem)] grid-cols-[minmax(0,1fr)] gap-6 px-4 py-6 sm:px-6 ${collapsed ? "lg:grid-cols-[4.5rem_1fr]" : "lg:grid-cols-[15rem_1fr]"}`}>
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <nav className="flex gap-1 overflow-x-auto rounded-box border border-base-300 bg-base-100 p-2 lg:flex-col" aria-label="Dashboard">
            {items.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} title={label}
                className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-base-200 ${collapsed ? "lg:justify-center" : ""} ${isActive(href) ? "bg-primary text-primary-content hover:bg-primary" : ""}`}>
                <Icon className="h-4 w-4 shrink-0" />
                <span className={collapsed ? "lg:hidden" : ""}>{label}</span>
              </Link>
            ))}
          </nav>
        </aside>
        <section className="min-w-0">{children}</section>
      </div>
    </div>
  );
}
