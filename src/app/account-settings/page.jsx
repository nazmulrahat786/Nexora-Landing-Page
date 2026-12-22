import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AccountPageShell from "@/components/AccountPageShell";
import DemoSettingsForm from "@/components/DemoSettingsForm";

export const metadata = {
  title: "Account Settings — Nexora",
  description: "Manage your demo Nexora account settings.",
};

export const instant = false;

export default async function AccountSettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <AccountPageShell
      eyebrow="Demo account settings"
      title="Account settings"
      description="Update demo personal details and notification preferences for your Nexora account."
    >
      <DemoSettingsForm
        email={session.user.email}
        name={session.user.name}
      />
    </AccountPageShell>
  );
}
