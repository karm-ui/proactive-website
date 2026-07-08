/* Services page */

const SERVICES_FULL = [
  {
    id: "accounting",
    icon: "book",
    n: "01",
    title: "Accounting & Bookkeeping",
    tagline: "Accurate books create confident decisions.",
    intro: "We maintain organized and audit-ready financial records that hold up to scrutiny.",
    scope: [
      "Daily transaction recording",
      "Ledger maintenance",
      "Bank & credit card reconciliation",
      "Journal entries & adjustments",
      "Month-end closing",
      "Financial statement preparation",
    ],
    gain: "Clean, organized, and audit-ready financial records that provide clarity and confidence.",
  },
  {
    id: "ap",
    icon: "cash",
    n: "02",
    title: "Accounts Payable",
    tagline: "Structured vendor payment management.",
    intro: "We ensure operations run without payment-related interruption.",
    scope: [
      "Vendor bill entry",
      "Approval coordination",
      "Payment tracking",
      "Vendor reconciliation",
      "Payables aging reports",
    ],
    gain: "Controlled expenses, timely payments, and improved vendor relationships.",
  },
  {
    id: "ar",
    icon: "receipt",
    n: "03",
    title: "Accounts Receivable",
    tagline: "Systematic invoicing and follow-ups.",
    intro: "We tighten the cash flow cycle so revenue lands when it should.",
    scope: [
      "Invoice preparation",
      "Receipt tracking",
      "Credit control",
      "Receivables aging reports",
    ],
    gain: "Improved collection cycles and predictable cash inflow.",
  },
  {
    id: "payroll",
    icon: "payroll",
    n: "04",
    title: "Payroll Processing",
    tagline: "Accurate and timely payroll, every cycle.",
    intro: "Structured reporting with complete statutory compliance.",
    scope: [
      "Salary computation",
      "Payslip generation",
      "Deduction calculations",
      "Payroll summaries",
      "Employee record support",
    ],
    gain: "Stress-free payroll processing and reduced administrative burden.",
  },
  {
    id: "vat",
    icon: "tax",
    n: "05",
    title: "VAT Returns",
    tagline: "Organized data, smooth compliance.",
    intro: "Accurate VAT preparation and supporting documentation, on time.",
    scope: [
      "VAT calculations",
      "Return preparation data",
      "Reconciliation reports",
      "Supporting documentation",
    ],
    gain: "Reduced compliance risk and well-prepared records for filing.",
  },
  {
    id: "mgmt",
    icon: "chart",
    n: "06",
    title: "Management Accounts",
    tagline: "Periodic reports for informed decisions.",
    intro: "Clear monthly and quarterly views of business performance.",
    scope: [
      "Monthly / quarterly financial reports",
      "Profit & loss statements",
      "Balance sheet summaries",
      "Budget vs actual comparison",
    ],
    gain: "Better visibility into business performance.",
  },
  {
    id: "yearend",
    icon: "calendar",
    n: "07",
    title: "Year-End Accounts",
    tagline: "Simpler tax and audit processes.",
    intro: "Well-prepared year-end records ready for professional review.",
    scope: [
      "Final reconciliations",
      "Closing adjustments",
      "Financial statement preparation",
      "Supporting schedules",
    ],
    gain: "Organized year-end accounts ready for professional review.",
  },
  {
    id: "audit",
    icon: "shield",
    n: "08",
    title: "Audit Support",
    tagline: "Smooth, efficient audits.",
    intro: "Structured documentation that reduces audit friction.",
    scope: [
      "Audit schedules",
      "Supporting reconciliations",
      "Documentation preparation",
      "Coordination support",
    ],
    gain: "Reduced audit queries and faster completion.",
  },
];

const Services = ({ setPage, tweaks }) => {
  useReveal();
  const [active, setActive] = React.useState(() => {
    const pending = window.__pendingService;
    window.__pendingService = null;
    return SERVICES_FULL.some(s => s.id === pending) ? pending : "accounting";
  });
  const activeService = SERVICES_FULL.find(s => s.id === active);

  return (
    <div className="page-fade" data-screen-label="Services">
      {/* HERO */}
      <section style={{
        background: "var(--c-hero-grad)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        paddingBottom: 100
      }} data-screen-label="Services · Hero">
        <div className="hero-bg">
          {tweaks.showBlobs && (
            <>
              <div className="blob emerald" style={{ width: 460, height: 460, top: -80, left: 100 }}/>
              <div className="blob teal" style={{ width: 520, height: 520, top: 50, right: -100, animationDelay: "-7s" }}/>
            </>
          )}
          <div className="grid-bg"/>
          {tweaks.showGrain && <div className="grain"/>}
        </div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <Nav page="services" setPage={setPage} dark/>
        </div>

        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: 80 }}>
          <div className="reveal" style={{ maxWidth: 900 }}>
            <h1 className="h-display" style={{ color: "#fff", marginBottom: 28 }}>
              One dependable team for your <span className="serif grad-text">finance, reporting, and compliance.</span>
            </h1>
            <p className="lead" style={{ color: "rgba(255,255,255,.78)", fontSize: 19, maxWidth: 700, marginBottom: 32 }}>
              Instead of managing multiple service providers, you work with one accountable team handling your financial and operational workflows.
            </p>
            <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "rgba(255,255,255,.85)", fontSize: 22, lineHeight: 1.4, maxWidth: 600 }}>
              You don't outsource tasks. You outsource operational responsibility.
            </p>
          </div>
        </div>
      </section>

      {/* APPROACH STRIP */}
      <section style={{ background: "#fff", padding: "48px 0", borderBottom: "1px solid var(--c-line)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr auto 1fr", gap: 32, alignItems: "center" }}>
            {["Understand", "Structure", "Execute", "Review"].map((step, i) => (
              <React.Fragment key={step}>
                <div style={{ textAlign: "center" }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--c-mute)", letterSpacing: "0.1em", marginBottom: 6 }}>
                    STEP {i+1} / 4
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{step}</div>
                </div>
                {i < 3 && (
                  <div style={{ width: 60, height: 1, background: "linear-gradient(to right, var(--c-line) 0%, var(--c-accent) 50%, var(--c-line) 100%)", position: "relative" }}>
                    <Icon name="arrow" size={14} style={{ position: "absolute", right: -6, top: -7, color: "var(--c-accent)" }} stroke={2}/>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID — bento with hover details */}
      <section className="section" data-screen-label="Services · Grid">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 56, display: "grid", gridTemplateColumns: "1fr auto", gap: 60, alignItems: "end" }}>
            <div>
              <h2 className="h-1">
                Choose a service, <span className="serif" style={{ color: "var(--c-mute)" }}>or all eight.</span>
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: 360 }}>
              Each service runs through documented SOPs, internal review layers, and structured tracking.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {SERVICES_FULL.map((s, i) => (
              <ServiceCard
                key={s.id}
                s={s}
                index={i}
                isActive={active === s.id}
                onClick={() => setActive(s.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE SERVICE DETAIL */}
      <section className="section tight" data-screen-label="Services · Detail">
        <div className="container">
          <div className="reveal card" style={{
            padding: 56,
            background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
            color: "#fff",
            border: "none",
            position: "relative",
            overflow: "hidden",
            borderRadius: 28
          }}>
            <div style={{ position: "absolute", top: -80, right: -50, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.3), transparent 65%)" }}/>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }} key={activeService.id}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
                  <div style={{
                    width: 60, height: 60, borderRadius: 16,
                    background: "var(--c-accent-grad)",
                    color: "#fff",
                    display: "grid", placeItems: "center",
                    boxShadow: "0 16px 40px -10px rgba(16,185,129,.5)"
                  }}>
                    <Icon name={activeService.icon} size={26}/>
                  </div>
                  <div>
                    <div className="mono" style={{ fontSize: 12, color: "rgba(255,255,255,.7)", letterSpacing: "0.1em" }}>SERVICE {activeService.n} / 08</div>
                    <h2 className="h-2" style={{ color: "#fff", marginTop: 2 }}>{activeService.title}</h2>
                  </div>
                </div>

                <p style={{ fontSize: 22, lineHeight: 1.45, fontWeight: 500, color: "#fff", marginBottom: 18, fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
                  "{activeService.tagline}"
                </p>
                <p style={{ fontSize: 16, lineHeight: 1.65, color: "rgba(255,255,255,.86)", marginBottom: 28 }}>
                  {activeService.intro}
                </p>

                {/* What you gain box */}
                <div style={{
                  padding: 24,
                  background: "rgba(16,185,129,.1)",
                  border: "1px solid rgba(16,185,129,.25)",
                  borderRadius: 18,
                  position: "relative"
                }}>
                  <div className="mono" style={{ fontSize: 11, color: "#34d399", letterSpacing: "0.1em", marginBottom: 8, fontWeight: 600 }}>
                    ✦ WHAT YOU GAIN
                  </div>
                  <div style={{ fontSize: 17, color: "#fff", lineHeight: 1.5, fontWeight: 500, letterSpacing: "-0.01em" }}>
                    {activeService.gain}
                  </div>
                </div>
              </div>

              <div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {activeService.scope.map((item, i) => (
                    <div key={i} style={{
                      padding: "18px 0",
                      borderBottom: i < activeService.scope.length - 1 ? "1px solid rgba(255,255,255,.08)" : "none",
                      display: "flex", alignItems: "center", gap: 16
                    }}>
                      <span style={{
                        width: 28, height: 28, borderRadius: 999,
                        background: "rgba(255,255,255,.06)",
                        border: "1px solid rgba(255,255,255,.12)",
                        display: "grid", placeItems: "center",
                        color: "#34d399",
                        fontFamily: "var(--font-mono)",
                        fontSize: 11, fontWeight: 600
                      }}>{String(i+1).padStart(2,"0")}</span>
                      <span style={{ fontSize: 16, color: "#fff", fontWeight: 500 }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
                  <button className="btn btn-accent">Discuss this service <Icon name="arrow" size={16} stroke={2} className="arrow"/></button>
                  <button className="btn btn-outline on-dark">Download SOP sample</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKING APPROACH visualization */}
      <section className="section" data-screen-label="Services · Approach">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 80, alignItems: "center" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ marginBottom: 24 }}>
                Aligned with your workflow. <span className="grad-text">Not the other way around.</span>
              </h2>
              <p className="lead" style={{ marginBottom: 24 }}>
                We implement structured processes and deliver consistent financial support — without constant supervision.
              </p>
              <p style={{ fontSize: 16, color: "var(--c-mute)", lineHeight: 1.65 }}>
                Each engagement starts by mapping how you work today, then building SOPs around that reality. We adjust to you; you don't adjust to us.
              </p>
            </div>

            {/* Flow diagram */}
            <div className="reveal card" style={{ padding: 40, background: "#fff" }}>
              {[
                { l: "Understand", d: "Workflow discovery", icon: "eye", c: "var(--c-ink-2)" },
                { l: "Structure", d: "SOP creation", icon: "layers", c: "var(--c-accent-2)" },
                { l: "Execute", d: "Dedicated team", icon: "process", c: "var(--c-accent)" },
                { l: "Review", d: "Reporting & improvement", icon: "refresh", c: "var(--c-emerald-2)" },
              ].map((step, i) => (
                <div key={step.l} style={{
                  display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 20, alignItems: "center",
                  padding: 18,
                  borderRadius: 14,
                  background: i % 2 ? "var(--c-bg)" : "transparent",
                  marginBottom: 4,
                  position: "relative"
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: step.c, color: "#fff",
                    display: "grid", placeItems: "center"
                  }}><Icon name={step.icon} size={22}/></div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em" }}>{step.l}</div>
                    <div style={{ fontSize: 14, color: "var(--c-mute)" }}>{step.d}</div>
                  </div>
                  <div className="mono" style={{ fontSize: 12, color: "var(--c-mute)", letterSpacing: "0.08em" }}>0{i+1}</div>
                  {i < 3 && (
                    <div style={{
                      position: "absolute", left: 41, bottom: -12,
                      width: 2, height: 16,
                      background: "linear-gradient(to bottom, var(--c-line), transparent)"
                    }}/>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section" style={{ background: "var(--c-bg)" }}>
        <div className="container">
          <div className="reveal" style={{
            textAlign: "center",
            padding: 80,
            background: "#fff",
            borderRadius: 32,
            border: "1px solid var(--c-line)",
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{ position: "absolute", inset: 0, opacity: .5 }}>
              <div className="blob emerald" style={{ width: 300, height: 300, top: -100, left: -50, opacity: .2 }}/>
              <div className="blob teal" style={{ width: 300, height: 300, bottom: -100, right: -50, opacity: .2 }}/>
            </div>
            <div style={{ position: "relative" }}>
              <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 28, color: "var(--c-text)", margin: 0, marginBottom: 16 }}>
                Final note
              </p>
              <h2 className="h-1" style={{ maxWidth: 800, margin: "0 auto 28px" }}>
                ProActive Outsourcing LLP ensures your operational responsibility <span className="grad-text">stays under control.</span>
              </h2>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32 }}>
                <button className="btn btn-primary" onClick={() => setPage("schedule")}>
                  Schedule consultation <Icon name="arrow" size={16} stroke={2} className="arrow"/>
                </button>
                <button className="btn btn-outline" onClick={() => setPage("assurance")}>
                  See our assurance
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

const ServiceCard = ({ s, index, isActive, onClick }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      className={"card reveal"}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: 28,
        cursor: "pointer",
        background: isActive ? "linear-gradient(135deg, #0F172A, #1E3A8A)" : "#fff",
        color: isActive ? "#fff" : undefined,
        borderColor: isActive ? "transparent" : (hovered ? "var(--c-accent-2)" : "var(--c-line)"),
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 40px -16px rgba(15,23,42,.2)" : "var(--sh-1)",
        transition: "all .35s cubic-bezier(.2,.7,.2,1)",
        position: "relative",
        overflow: "hidden",
        minHeight: 240,
        display: "flex", flexDirection: "column"
      }}
    >
      {isActive && (
        <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.3), transparent 65%)" }}/>
      )}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "start",
        marginBottom: 28, position: "relative"
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: 12,
          background: isActive ? "rgba(255,255,255,.1)" : "var(--c-bg)",
          border: isActive ? "1px solid rgba(255,255,255,.15)" : "1px solid var(--c-line)",
          color: isActive ? "#34d399" : "var(--c-accent-2)",
          display: "grid", placeItems: "center"
        }}>
          <Icon name={s.icon} size={22}/>
        </div>
        <div className="mono" style={{
          fontSize: 12,
          color: isActive ? "rgba(255,255,255,.7)" : "var(--c-mute-2)",
          letterSpacing: "0.08em"
        }}>{s.n}</div>
      </div>
      <h3 style={{
        margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em",
        marginBottom: 8, lineHeight: 1.25,
        color: isActive ? "#fff" : undefined,
        position: "relative"
      }}>{s.title}</h3>
      <p style={{
        margin: 0, fontSize: 14, lineHeight: 1.55,
        color: isActive ? "rgba(255,255,255,.84)" : "var(--c-mute)",
        position: "relative"
      }}>{s.tagline}</p>
      <div style={{
        marginTop: "auto", paddingTop: 20,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "relative"
      }}>
        <div style={{
          fontSize: 12, fontWeight: 600,
          color: isActive ? "#34d399" : "var(--c-accent-2)",
          opacity: hovered || isActive ? 1 : 0.6,
          transition: "opacity .25s"
        }}>
          {isActive ? "Currently viewing" : "View details"}
        </div>
        <Icon name="arrowUR" size={16} style={{
          color: isActive ? "#34d399" : "var(--c-accent-2)",
          transform: hovered ? "translate(2px, -2px)" : "none",
          transition: "transform .25s ease"
        }} stroke={2}/>
      </div>
    </div>
  );
};

Object.assign(window, { Services, SERVICES_FULL });
