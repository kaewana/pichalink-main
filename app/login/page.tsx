"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useAuth();
  const [email, setEmail] = React.useState(user?.email || "");
  const [name, setName] = React.useState(user?.name || "");
  const [password, setPassword] = React.useState("");

  React.useEffect(() => {
    if (user) {
      // already logged in
      router.push("/onboarding");
    }
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // look for existing stored user
    const stored = localStorage.getItem("pichalink_user");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.email === email) {
        if (parsed.password && parsed.password !== password) {
          alert("Incorrect password");
          return;
        }
        login(parsed);
        router.push("/explore");
        return;
      }
    }
    // otherwise create new user
    login({ name: name || "", email, password });
    router.push("/onboarding");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <form
        onSubmit={handleSubmit}
        className="max-w-md w-full p-6 bg-white rounded-lg shadow"
      >
        <h2 className="text-2xl font-bold mb-4">Login / Create Account</h2>
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-[#FFD700] py-2 rounded font-medium"
          >
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}
