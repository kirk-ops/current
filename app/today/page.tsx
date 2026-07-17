import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Today" };

export default function TodayPage() {
  return (
    <PageIntro
      eyebrow="Friday, July 17"
      title="Today"
      description="A clear view of the conversations, follow-ups, and customer moments that matter today."
    />
  );
}
