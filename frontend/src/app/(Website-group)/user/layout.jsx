"use client";

import { useUser } from "@/Context/UserContext";
import UserSidebar from "@/components/UserSidebar";

export default function UserLayout({ children }) {
  const { user } = useUser();

  // If not logged in, just render children (the user/page.jsx handles the auth forms)
  if (!user) {
    return <>{children}</>;
  }

  // Logged in — show sidebar + content
  return (
    <div className="w-full bg-white min-h-screen py-10 px-4 md:px-10 lg:px-16">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        <UserSidebar />
        <div className="flex-1 min-w-0">
          {children}
        </div>
      </div>
    </div>
  );
}
