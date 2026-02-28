"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useAuth } from "../context/AuthContext";
import { getInbox, getViews } from "../utils/providerStorage";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface InboxMessage {
  clientName: string;
  clientEmail: string;
  text: string;
  timestamp: number;
}

const providers = [
  { id: 1, name: "Alex Mwangi", profession: "Photographer" },
  { id: 2, name: "Sarah Kimani", profession: "Videographer" },
  { id: 3, name: "John Kamau", profession: "Video Editor" },
  { id: 4, name: "Amina Yusuf", profession: "Videographer" },
  { id: 5, name: "Brian Otieno", profession: "Video Editor" },
  { id: 6, name: "Mercy Njeri", profession: "Wedding Photographer" },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  // views derived from storage

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (user.role !== "provider") {
      // only providers have dashboard
      router.push("/explore");
      return;
    }
    // no synchronous state updates needed here
  }, [user, router]);


  if (!user || user.role !== "provider") {
    return null;
  }

  // compute provider object once
  const provider = providers.find(
    (p) => p.name === user.name && p.profession === user.providerType
  );
  const inbox = provider ? getInbox(provider.id) : [];
  const views = provider ? getViews(provider.id) : 0;

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-2xl font-bold mb-4">Provider Dashboard</h1>
      {user.avatarUrl && (
        <div className="flex items-center mb-4">
          <Image
            src={user.avatarUrl}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover mr-4"
            width={64}
            height={64}
          />
          <div>
            <p className="font-semibold">{user.name}</p>
            {user.description && (
              <p className="text-sm text-gray-600">{user.description}</p>
            )}
          </div>
        </div>
      )}
      <p className="mb-4">Views: {views}</p>
      <h2 className="text-xl font-semibold mb-2">Inbox</h2>
      {inbox.length === 0 ? (
        <p className="text-gray-500">No messages yet.</p>
      ) : (
        <ul className="space-y-2">
          {inbox.map((msg, i) => (
            <li key={i} className="border p-2 rounded">
              <p className="font-medium">From: {msg.clientName}</p>
              <p className="text-sm text-gray-500">{msg.clientEmail}</p>
              <p className="mt-1">{msg.text}</p>
              <p className="text-xs text-gray-400">
                {new Date(msg.timestamp).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6">
        <Link href="/" className="text-[#FFD700] underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
