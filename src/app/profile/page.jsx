import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Mail, ShieldCheck, UserRound } from "lucide-react";
import { auth } from "@/auth";
import ProfileSignOutButton from "@/components/ProfileSignOutButton";

export const metadata = {
  title: "My Profile — Nexora",
  description: "View your Nexora Google account profile.",
};

export const instant = false;

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) redirect("/login");

  const { name, email, image } = session.user;

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-10 sm:py-16">
      <div className="grid-pattern pointer-events-none absolute inset-0" />
      <div className="section-shell relative">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          Back to Nexora
        </Link>

        <section className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_30px_90px_rgba(15,23,42,.10)]">
          <div className="h-32 bg-slate-950 sm:h-40">
            <div className="grid-pattern h-full opacity-40" />
          </div>

          <div className="px-6 pb-8 sm:px-10 sm:pb-10">
            <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
              {image ? (
                <Image
                  src={image}
                  alt={`${name || "User"} profile photo`}
                  width={112}
                  height={112}
                  priority
                  className="h-28 w-28 rounded-[24px] border-4 border-white object-cover shadow-lg sm:h-32 sm:w-32"
                />
              ) : (
                <span className="grid h-28 w-28 place-items-center rounded-[24px] border-4 border-white bg-[#635bff] text-3xl font-semibold text-white shadow-lg sm:h-32 sm:w-32">
                  {name?.charAt(0) || "U"}
                </span>
              )}
              <ProfileSignOutButton />
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#635bff]">
                Google account
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
                {name || "Nexora User"}
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Your Nexora profile and account details.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <ProfileDetail
                icon={UserRound}
                label="Full name"
                value={name || "Not provided"}
              />
              <ProfileDetail
                icon={Mail}
                label="Email address"
                value={email || "Not provided"}
              />
              <ProfileDetail
                icon={ShieldCheck}
                label="Sign-in method"
                value="Google OAuth"
              />
              <ProfileDetail
                icon={ShieldCheck}
                label="Account status"
                value="Active"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function ProfileDetail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#635bff] shadow-sm">
        <Icon size={17} />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          {label}
        </p>
        <p className="mt-1 break-words text-sm font-semibold text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}
