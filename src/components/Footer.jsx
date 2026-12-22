import {
  AtSign,
  BriefcaseBusiness,
  Code2,
  UsersRound,
} from "lucide-react";

const footerGroups = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "Updates"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Contact", "Blog"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Help Center", "Community", "Guides"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Security"],
  },
];

const socials = [
  { label: "GitHub", icon: Code2, href: "#home" },
  { label: "LinkedIn", icon: BriefcaseBusiness, href: "#home" },
  { label: "X", icon: AtSign, href: "#home" },
  { label: "Facebook", icon: UsersRound, href: "#home" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="section-shell py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_2.85fr]">
          <div>
            <a href="#home" className="flex items-center gap-2 text-[17px] font-semibold tracking-[0.18em] text-slate-950">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#635bff] text-sm text-white">
                N
              </span>
              NEXORA
            </a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-slate-500">
              Build better. Launch faster.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#635bff]/30 hover:bg-[#635bff]/5 hover:text-[#635bff]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-slate-950">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#home"
                        className="text-sm text-slate-500 transition hover:text-[#635bff]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nexora. All rights reserved.</p>
          <p>Designed for teams that move with purpose.</p>
        </div>
      </div>
    </footer>
  );
}
