const companies = ["ORBIT", "VERTEX", "LUMIO", "NOVA", "PIXEL", "FLOWLY"];

export default function TrustedCompanies() {
  return (
    <section aria-label="Trusted companies" className="border-y border-slate-100 bg-white py-10">
      <div className="section-shell">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          Trusted by modern teams
        </p>
        <div className="mt-7 grid grid-cols-2 items-center gap-x-6 gap-y-7 text-center sm:grid-cols-3 lg:grid-cols-6">
          {companies.map((company, index) => (
            <span
              key={company}
              className={`text-sm font-semibold tracking-[0.14em] text-slate-400 ${
                index % 2 === 0 ? "font-serif" : "font-sans"
              }`}
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
