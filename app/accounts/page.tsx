import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Accounts" };

export default function AccountsPage() {
  return <PageIntro title="Accounts" description="Find every Drink H2O customer relationship in one calm, focused place." />;
}
