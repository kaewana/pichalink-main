"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../app/context/AuthContext";

export default function AuthControls() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (user) {
    return (
      <div className="flex gap-4 items-center">
        <span className="text-sm">Hi, {user.name}</span>
        {user.role === "provider" && (
          <Link href="/dashboard" className="text-sm hover:text-[#FFD700]">
            Dashboard
          </Link>
        )}
        <button
          onClick={handleLogout}
          className="text-sm text-red-500 hover:underline"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-4 text-sm font-medium">
      <Link href="/login" className="hover:text-[#FFD700]">
        Login
      </Link>
      <Link href="/signup" className="hover:text-[#FFD700]">
        Sign up
      </Link>
    </div>
  );
}
