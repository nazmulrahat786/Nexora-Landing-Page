"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  CreditCard,
  LogOut,
  Menu,
  Settings,
  UserRound,
  X,
} from "lucide-react";
import { signOut as nextAuthSignOut, useSession } from "next-auth/react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const { data: session, status, update } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [toast, setToast] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.interactionRatio - a.interactionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -55%", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!profileOpen) return;
    const closeOnOutsideClick = (event) => {
      if (!profileRef.current?.contains(event.target)) setProfileOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setProfileOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [profileOpen]);

  const closeMenu = () => setMenuOpen(false);

  const signOut = async () => {
    setProfileOpen(false);
    await nextAuthSignOut({ redirect: false });
    await update();
    setToast("You have been signed out.");
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className="section-shell flex h-[72px] items-center justify-between"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="flex items-center gap-2 text-[17px] font-semibold tracking-[0.18em] text-slate-950"
          aria-label="Nexora home"
          onClick={closeMenu}
        >
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#635bff] text-sm text-white shadow-[0_8px_20px_rgba(99,91,255,.25)]">
            N
          </span>
          NEXORA
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium transition-colors ${
                activeSection === link.href.slice(1)
                  ? "text-slate-950"
                  : "text-slate-500 hover:text-slate-950"
              }`}
            >
              {link.label}
              {activeSection === link.href.slice(1) && (
                <motion.span
                  layoutId="active-nav"
                  className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-[#635bff]"
                />
              )}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {session ? (
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 pr-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              >
                {session.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-lg object-cover"
                  />
                ) : (
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#635bff] text-xs font-semibold text-white">
                    {getInitials(session.user?.name)}
                  </span>
                )}
                <span className="max-w-28 truncate">
                  {session.user?.name || "My Profile"}
                </span>
                <ChevronDown
                  size={14}
                  className={`transition-transform ${profileOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-[calc(100%+10px)] w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_55px_rgba(15,23,42,.15)]"
                  >
                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                      {session.user?.image ? (
                        <Image
                          src={session.user.image}
                          alt=""
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#635bff] text-sm font-semibold text-white">
                          {getInitials(session.user?.name)}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-950">
                          {session.user?.name || "Nexora User"}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-500">
                          {session.user?.email}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2">
                      <ProfileMenuButton
                        icon={UserRound}
                        label="My Profile"
                        href="/profile"
                        onClick={() => {
                          setProfileOpen(false);
                        }}
                      />
                      <ProfileMenuButton
                        icon={Settings}
                        label="Account Settings"
                        href="/account-settings"
                        onClick={() => {
                          setProfileOpen(false);
                        }}
                      />
                      <ProfileMenuButton
                        icon={CreditCard}
                        label="Billing"
                        href="/billing"
                        onClick={() => {
                          setProfileOpen(false);
                        }}
                      />
                    </div>

                    <div className="mt-2 border-t border-slate-100 pt-2">
                      <ProfileMenuButton
                        icon={LogOut}
                        label="Sign Out"
                        destructive
                        onClick={signOut}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              href="/login"
              disabled={status === "loading"}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-[#635bff]"
            >
              {status === "loading" ? "Loading..." : "Sign In"}
            </Link>
          )}
          <a
            href="#pricing"
            className="rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(15,23,42,.15)] transition hover:-translate-y-0.5 hover:bg-[#635bff] hover:shadow-[0_12px_28px_rgba(99,91,255,.22)] focus-visible:outline-2 focus-visible:outline-[#635bff]"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
          >
            <div className="section-shell flex flex-col gap-1 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    activeSection === link.href.slice(1)
                      ? "bg-[#635bff]/8 text-[#5048e5]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#pricing"
                onClick={closeMenu}
                className="mt-2 rounded-xl bg-slate-950 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Get Started
              </a>
              {session && (
                <div className="mt-2 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#635bff] text-xs font-semibold text-white">
                      {getInitials(session.user?.name)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-950">
                      {session.user?.name || "Nexora User"}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {session.user?.email}
                    </p>
                  </div>
                </div>
              )}
              {session ? (
                <button
                  type="button"
                  onClick={signOut}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <UserRound size={16} />
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="fixed bottom-5 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-medium text-white shadow-[0_16px_40px_rgba(15,23,42,.25)]"
          >
            <CheckCircle2 size={17} className="text-emerald-400" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function getInitials(name) {
  if (!name) return "NU";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function ProfileMenuButton({
  icon: Icon,
  label,
  onClick,
  href,
  destructive = false,
}) {
  const content = (
    <>
      <Icon size={16} />
      {label}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        role="menuitem"
        onClick={onClick}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-950"
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
        destructive
          ? "text-red-600 hover:bg-red-50"
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
      }`}
    >
      {content}
    </button>
  );
}
