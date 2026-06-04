import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppShell } from "@/src/components/app-shell";
import { createServerClient } from "@/src/lib/supabase/server";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <AppShell user={user}>{children}</AppShell>;
}
