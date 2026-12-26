import { redirect } from "next/navigation";
import { session } from "@/lib/server/auth";
import { AdminShell } from "@/components/admin/AdminUI";
export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await session(); if (!user) redirect("/admin/login");
  return <AdminShell user={user}>{children}</AdminShell>;
}
