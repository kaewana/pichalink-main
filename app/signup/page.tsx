"use client";

import React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const params = useSearchParams();
  const type = params?.get("type");

  React.useEffect(() => {
    if (type) {
      switch (type) {
        case "photographer":
          router.push("/signup/photographer");
          break;
        case "videographer":
          router.push("/signup/videographer");
          break;
        case "editor":
          router.push("/signup/editor");
          break;
      }
    }
  }, [type, router]);

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-6">Create an account</h1>
      <p className="mb-4 text-gray-600">Select the type of creator you are:</p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/signup/photographer" className="px-6 py-3 bg-[#FFD700] rounded-2xl font-medium text-center">
          Photographer
        </Link>
        <Link href="/signup/videographer" className="px-6 py-3 bg-[#FFD700] rounded-2xl font-medium text-center">
          Videographer
        </Link>
        <Link href="/signup/editor" className="px-6 py-3 bg-[#FFD700] rounded-2xl font-medium text-center">
          Video Editor
        </Link>
      </div>
    </div>
  );
}
