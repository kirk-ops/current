import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Deliveries" };

export default function DeliveriesPage() {
  return <PageIntro title="Deliveries" description="Follow upcoming deliveries and stay ahead of anything that needs attention." />;
}
