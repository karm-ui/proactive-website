/* Nav + Footer */

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "assurance", label: "Assurance" },
];

const Nav = ({ page, setPage, dark = false }) => {
  return (
    <div className="nav-wrap">
      <div className="container">
        <div className={"nav-inner" + (dark ? " on-dark" : "")}>
          <a className="brand" onClick={(e) => { e.preventDefault(); setPage("home"); }} href="#" style={{ padding: "4px 0" }}>
            <img src="uploads/logo.png" alt="ProActive Outsourcing LLP" style={{ height: 38, width: "auto", display: "block" }} />
          </a>
          <div className="nav-links">
            {NAV_LINKS.map(l => (
              <button
                key={l.id}
                className={"nav-link" + (page === l.id ? " active" : "")}
                onClick={() => setPage(l.id)}
              >{l.label}</button>
            ))}
          </div>
          <div className="nav-cta">
            <button className="btn btn-accent btn-sm" onClick={() => setPage("schedule")}>
              Schedule a call <Icon name="arrow" size={14} stroke={2} className="arrow" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = ({ setPage }) => {
  const cols = [
    {
      title: "Services",
      links: [
        "Accounting & Bookkeeping",
        "Accounts Payable",
        "Accounts Receivable",
        "Payroll Processing",
        "VAT Returns",
        "Year-End Accounts",
      ],
      onClick: (l) => {
        const map = {
          "Accounting & Bookkeeping": "accounting",
          "Accounts Payable": "ap",
          "Accounts Receivable": "ar",
          "Payroll Processing": "payroll",
          "VAT Returns": "vat",
          "Year-End Accounts": "yearend",
        };
        window.__pendingService = map[l];
        setPage("services");
      },
    },
    {
      title: "Company",
      links: ["About", "Assurance Framework", "Working Model", "Careers", "Contact"],
      onClick: (l) => {
        if (l === "About") setPage("about");
        else if (l === "Assurance Framework") setPage("assurance");
        else if (l === "Working Model") setPage("workingmodel");
        else if (l === "Careers") setPage("careers");
      }
    },
    {
      title: "Resources",
      links: ["Onboarding guide", "Process SOPs", "Security overview", "FAQ", "Newsletter"],
      onClick: (l) => {
        if (l === "Onboarding guide") setPage("onboarding");
        else if (l === "Process SOPs") setPage("sops");
        else if (l === "Security overview") setPage("security");
        else if (l === "FAQ") setPage("faq");
        else if (l === "Newsletter") setPage("newsletter");
      }
    },
  ];

  return (
    <footer className="footer">
      <div className="grid-bg" style={{ opacity: .35 }} />
      <div className="container" style={{ position: "relative" }}>
        {/* Big CTA block */}
        <div style={{
          background: "linear-gradient(135deg, rgba(30,58,138,.4) 0%, rgba(16,185,129,.15) 100%)",
          border: "1px solid rgba(255,255,255,.1)",
          borderRadius: 28,
          padding: "56px 56px",
          marginBottom: 90,
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: -100, right: -50, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.3), transparent 60%)" }}/>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 60, alignItems: "center", position: "relative" }}>
            <div>
              <h2 className="h-1" style={{ color: "#fff", marginBottom: 20 }}>
                Let's simplify <span className="grad-text">your operations.</span>
              </h2>
              <p className="lead" style={{ color: "rgba(255,255,255,.86)", maxWidth: 520 }}>
                Stop spending valuable time on repetitive operational tasks. Partner with us and focus on scaling your business.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
                <button className="btn btn-accent" onClick={() => setPage("schedule")}>
                  Schedule free consultation <Icon name="arrow" size={16} stroke={2} className="arrow" />
                </button>
                <button className="btn btn-outline on-dark" onClick={() => setPage("schedule")}>Discuss your requirement</button>
              </div>
            </div>
            <div className="glass" style={{ padding: 28, borderRadius: 20 }}>
              {[
                "30-minute discovery call",
                "Workflow assessment",
                "Custom pricing proposal",
                "No-obligation engagement",
              ].map(t => (
                <div key={t} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "10px 0",
                  borderBottom: "1px solid rgba(255,255,255,.08)",
                  color: "rgba(255,255,255,.9)", fontSize: 15, fontWeight: 500
                }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: 999,
                    background: "rgba(16,185,129,.2)",
                    border: "1px solid rgba(16,185,129,.4)",
                    display: "grid", placeItems: "center",
                    color: "#34d399"
                  }}><Icon name="check" size={12} stroke={2.4}/></span>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main footer */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 60, marginBottom: 60 }}>
          <div>
            <div style={{ marginBottom: 18 }}>
              <img src="uploads/logo.png" alt="ProActive Outsourcing LLP" style={{ height: 42, width: "auto", display: "block" }} />
            </div>
            <p style={{ color: "rgba(255,255,255,.82)", fontSize: 15, lineHeight: 1.6, maxWidth: 380 }}>
              Professional outsourcing solutions in accounting, compliance, payroll, and back-office operations to help businesses operate efficiently and grow confidently.
            </p>
            {/* Newsletter */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,.84)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
                Operational notes · monthly
              </div>
              <form onSubmit={(e) => e.preventDefault()} style={{
                display: "flex", gap: 6, alignItems: "center",
                background: "rgba(255,255,255,.06)",
                border: "1px solid rgba(255,255,255,.1)",
                borderRadius: 999, padding: 4, maxWidth: 380
              }}>
                <input type="email" placeholder="your@company.com" style={{
                  flex: 1, background: "transparent", border: "none", outline: "none",
                  color: "#fff", padding: "10px 14px", fontSize: 15, fontFamily: "inherit"
                }} />
                <button className="btn btn-accent btn-sm" type="submit">Subscribe</button>
              </form>
            </div>
          </div>

          {cols.map(c => (
            <div key={c.title}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,.7)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
                {c.title}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {c.links.map(l => (
                  <a key={l} onClick={(e) => { e.preventDefault(); c.onClick && c.onClick(l); }} href="#" style={{
                    color: "rgba(255,255,255,.86)", fontSize: 15, textDecoration: "none",
                    transition: "color .2s ease"
                  }} onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                     onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.86)"}>
                    {l}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="divider dark" />

        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "28px 0", flexWrap: "wrap", gap: 16
        }}>
          <div style={{ color: "rgba(255,255,255,.7)", fontSize: 14 }}>
            © {new Date().getFullYear()} ProActive Outsourcing LLP. All rights reserved.
          </div>
          <div style={{ display: "flex", gap: 24, color: "rgba(255,255,255,.7)", fontSize: 14 }}>
            <a href="#" onClick={(e) => { e.preventDefault(); setPage("privacy"); }} style={{ color: "inherit", textDecoration: "none" }}>Privacy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setPage("terms"); }} style={{ color: "inherit", textDecoration: "none" }}>Terms</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setPage("security"); }} style={{ color: "inherit", textDecoration: "none" }}>Security</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setPage("status"); }} style={{ color: "inherit", textDecoration: "none" }}>Status</a>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          </div>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Nav, Footer, NAV_LINKS });
