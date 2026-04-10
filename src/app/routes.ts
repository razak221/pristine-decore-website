import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router";

function lazyRoute(
  loader: () => Promise<Record<string, unknown>>,
  exportName: string,
) {
  return async () => {
    const module = await loader();
    return { Component: module[exportName] as ComponentType };
  };
}

export const router = createBrowserRouter([
  // ── Public site ───────────────────────────────────────────
  {
    path: "/",
    lazy: lazyRoute(() => import("./components/RootLayout"), "RootLayout"),
    children: [
      { index: true, lazy: lazyRoute(() => import("./pages/Home"), "Home") },
      { path: "services", lazy: lazyRoute(() => import("./pages/Services"), "Services") },
      { path: "portfolio", lazy: lazyRoute(() => import("./pages/Portfolio"), "Portfolio") },
      { path: "about", lazy: lazyRoute(() => import("./pages/About"), "About") },
      { path: "contact", lazy: lazyRoute(() => import("./pages/Contact"), "Contact") },
    ],
  },
  // ── Admin login ───────────────────────────────────────────
  {
    path: "/admin",
    lazy: lazyRoute(() => import("./pages/admin/AdminLogin"), "AdminLogin"),
  },
  // ── Admin panel (protected via AdminLayout guard) ─────────
  {
    path: "/admin",
    lazy: lazyRoute(() => import("./pages/admin/AdminLayout"), "AdminLayout"),
    children: [
      { path: "dashboard", lazy: lazyRoute(() => import("./pages/admin/AdminDashboard"), "AdminDashboard") },
      { path: "messages", lazy: lazyRoute(() => import("./pages/admin/AdminMessages"), "AdminMessages") },
      { path: "portfolio", lazy: lazyRoute(() => import("./pages/admin/AdminPortfolio"), "AdminPortfolio") },
      { path: "traffic", lazy: lazyRoute(() => import("./pages/admin/AdminTraffic"), "AdminTraffic") },
      { path: "chat", lazy: lazyRoute(() => import("./pages/admin/AdminChat"), "AdminChat") },
    ],
  },
]);
