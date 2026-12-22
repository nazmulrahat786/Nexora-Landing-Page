import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AccountPageShell from "@/components/AccountPageShell";
import DemoBilling from "@/components/DemoBilling";

export const metadata = {
  title: "Billing — Nexora",
  description: "View your demo Nexora billing information.",
};

export const instant = false;

export default async function BillingPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <AccountPageShell
      eyebrow="Demo billing"
      title="Billing and plans"
      description="Review a demo Nexora Pro subscription, payment method, and billing history."
    >
      <DemoBilling />
    </AccountPageShell>
  );
}
