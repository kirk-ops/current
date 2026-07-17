import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return <PageIntro title="Settings" description="Manage your Current workspace, preferences, and team details." />;
}
