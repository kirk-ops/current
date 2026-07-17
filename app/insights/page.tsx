import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Insights" };

export default function InsightsPage() {
  return <PageIntro title="Insights" description="See the signals and sales patterns shaping the business right now." />;
}
