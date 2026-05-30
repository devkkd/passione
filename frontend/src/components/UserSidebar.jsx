"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/Context/UserContext";

const NAV_ITEMS = [
  { label: "My Account",          href: "/user" },
  { label: "Orders",              href: "/user/orders" },
  { label: "Profile Information", href: "/user/profile-info" },
  { label: "Password",            href: "/user/password" },
  { label: "Address Book",        href: "/user/address" },
];

export default function UserSidebar() {
  const pathname = usePathname();
  const { logout } = useUser();

  const isActive = (href) =>
    href === "/user" ? pathname === "/user" : pathname.startsWith(href);

  return (
    <aside className="w-full md:w-[260px] shrink-0 flex flex-col border border-gray-200">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`flex items-center justify-between px-5 py-4 text-[13px] border-b border-gray-100 transition-colors ${
            isActive(item.href)
              ? "font-semibold text-white"
              : "text-gray-500 hover:text-gray-800"
          }`}
          style={
            isActive(item.href)
              ? { background: "linear-gradient(180deg, #E9E9F3 0%, #767682 100%)" }
              : {}
          }
        >
          {item.label}
          <svg className="w-4 h-4 opacity-50 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      ))}

      {/* Log Out */}
      <div className="mt-auto p-4">
        <button
          onClick={logout}
          className="w-full py-3 border border-gray-300 text-[12px] font-semibold tracking-widest uppercase text-gray-700 hover:border-gray-500 transition-colors"
        >
          Log Out
        </button>
      </div>
    </aside>
  );
}
