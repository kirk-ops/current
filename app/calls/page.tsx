import type { Metadata } from "next";
import { CallsWorkspace } from "@/components/calls/calls-workspace";

export const metadata: Metadata = { title: "Calls" };

export default function CallsPage() {
  return <CallsWorkspace />;
}
