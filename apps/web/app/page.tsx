"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useCurrentUser } from "@/hooks/use-auth";

export default function HomePage() {
  const { data, isLoading, isSuccess } = useCurrentUser();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (isSuccess && data?.user) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [isLoading, isSuccess, data, router]);

  return null;
}
