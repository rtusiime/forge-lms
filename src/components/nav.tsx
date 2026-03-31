"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function Nav({ studentName }: { studentName: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/standards", label: "Standards" },
    { href: "/challenges", label: "Challenges" },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="text-xl font-bold tracking-tight">
            <span className="text-forge-orange">Forge</span>{" "}
            <span className="text-slate-900">Prep</span>
          </Link>
          <div className="flex gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-orange-50 text-forge-orange"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-600">{studentName}</span>
          <button
            onClick={handleLogout}
            className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}
