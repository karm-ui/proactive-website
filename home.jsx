/* Home page */

const SERVICES = [
  { icon: "book", title: "Accounting & Bookkeeping", desc: "Maintain organized, audit-ready financial records with precise transaction management and reconciliations." },
  { icon: "cash", title: "Accounts Payable", desc: "Smooth vendor payments and expense tracking to keep operations running without interruption." },
  { icon: "receipt", title: "Accounts Receivable", desc: "Systematic invoicing and follow-ups that improve your cash flow cycle." },
  { icon: "payroll", title: "Payroll Processing", desc: "Accurate salary calculations with complete statutory compliance and reporting." },
  { icon: "tax", title: "Tax & Compliance Support", desc: "Stay aligned with regulatory requirements and avoid penalties." },
  { icon: "chart", title: "Financial Reporting & Analysis", desc: "Understand your business performance through clear financial insights and reports." },
  { icon: "support", title: "Back-Office Support", desc: "Operational assistance that reduces internal workload and manpower dependency." },
];

const WHY_US = [
  { icon: "headset", title: "We work like your internal team", body: "Seamless communication and accountability — not just task execution." },
  { icon: "process", title: "Process-based accuracy", body: "Standardized systems ensure consistent and reliable output." },
  { icon: "sliders", title: "Cost optimization", body: "Save hiring, training, and infrastructure costs." },
  { icon: "layers", title: "Scalable support", body: "Increase or decrease workload handling anytime." },
  { icon: "lock", title: "Confidential & secure", body: "Your business data is handled with strict privacy controls." },
  { icon: "clock", title: "Quick turnaround time", body: "Faster delivery without compromising quality." },
];

const STEPS = [
  { n: "01", title: "Understand your process", body: "We analyze your current workflow and requirements through structured discovery sessions." },
  { n: "02", title: "Transition & setup", body: "Secure onboarding, SOP creation, and process mapping with your dedicated team." },
  { n: "03", title: "Execution & monitoring", body: "Dedicated team works with defined SOPs while we monitor every deliverable." },
  { n: "04", title: "Review & improve", body: "Regular reporting and performance optimization based on outcomes." },
];

const BENEFITS = [
  "More time for business growth",
  "Better financial clarity",
  "Reduced operational stress",
  "Improved compliance",
  "Predictable monthly cost",
  "Reliable support team",
];

const TRUST_STRIP = [
  "Process-driven workflow",
  "Secure data handling",
  "Dedicated team support",
  "Cost-effective operations",
];

const Home = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="Home">
      {/* ============ HERO ============ */}
      <section style={{
        position: "relative",
        background: "var(--c-hero-grad)",
        color: "#fff",
        overflow: "hidden",
        paddingTop: 0,
        paddingBottom: 120
      }} data-screen-label="Home · Hero">
        {/* background layers */}
        <div className="hero-bg">
          {tweaks.showBlobs && (
            <>
              <div className="blob emerald" style={{ width: 480, height: 480, top: -120, left: -100 }} />
              <div className="blob teal" style={{ width: 560, height: 560, top: 100, right: -150, animationDelay: "-6s" }} />
              <div className="blob indigo" style={{ width: 380, height: 380, top: 300, left: "30%", opacity: .35, animationDelay: "-12s" }} />
            </>
          )}
          <div className="grid-bg" />
          {tweaks.showGrain && <div className="grain" />}
        </div>

        {/* nav lives inside hero so it's on dark */}
        <div style={{ position: "relative", zIndex: 2 }}>
          <Nav page="home" setPage={setPage} dark />
        </div>

        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: 80 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 60, alignItems: "center" }}>
            <div className="reveal">
              <h1 className="h-display" style={{ color: "#fff", marginBottom: 28 }}>
                Build your business.<br/>
                We'll <span className="serif grad-text">run the operations.</span>
              </h1>

              <p className="lead" style={{ color: "rgba(255,255,255,.86)", maxWidth: 560, marginBottom: 12 }}>
                ProActive Outsourcing LLP helps firms and businesses streamline accounting and operational workflows with accuracy, security, and predictable costs.
              </p>
              <p style={{ color: "rgba(255,255,255,.75)", fontSize: 15, fontStyle: "italic", marginBottom: 40, maxWidth: 520 }}>
                From daily bookkeeping to financial reporting, we manage the workload while you focus on growth.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 56 }}>
                <button className="btn btn-accent" onClick={() => setPage("schedule")}>
                  Schedule free consultation <Icon name="arrow" size={16} stroke={2} className="arrow" />
                </button>
                <button className="btn btn-outline on-dark" onClick={() => setPage("schedule")}>
                  Discuss your requirement
                </button>
              </div>

              {/* mini-stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, auto)", gap: 48, paddingTop: 32, borderTop: "1px solid rgba(255,255,255,.1)" }}>
                {[
                  { v: 120, suf: "+", l: "Active engagements" },
                  { v: 99, suf: "%", l: "SLA on-time delivery" },
                  { v: 8, suf: "yrs", l: "Operational track record" },
                ].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
                      <Counter to={s.v} suffix={s.suf} />
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,.75)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500, marginTop: 4 }}>
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: dashboard mock */}
            <div className="reveal" style={{ position: "relative" }}>
              <DashboardMock />
              <FloatingCard style={{ left: -60, top: 120, padding: "10px 14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#10B981,#14B8A6)", display: "grid", placeItems: "center", color: "#fff" }}>
                    <Icon name="check" size={14} stroke={2.4}/>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "#64748b", fontWeight: 500 }}>Bank reconciled</div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>Wells Fargo · ****4221</div>
                  </div>
                </div>
              </FloatingCard>
              <FloatingCard style={{ right: -40, bottom: 60, padding: "12px 16px" }}>
                <div style={{ fontSize: 10, color: "#64748b", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Closing cycle</div>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>3.2 <span style={{ fontSize: 14, color: "#64748b", fontWeight: 500 }}>days</span></div>
                <div style={{ fontSize: 11, color: "#059669", fontWeight: 600, marginTop: 2 }}>↓ 1.8d vs last month</div>
              </FloatingCard>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRUST STRIP ============ */}
      <section style={{ background: "#fff", borderBottom: "1px solid var(--c-line)", padding: "32px 0" }}>
        <div className="container">
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 30
          }}>
            <div style={{ fontSize: 14, color: "var(--c-mute)", maxWidth: 280, lineHeight: 1.5 }}>
              Trusted by growing businesses for dependable offshore support
            </div>
            <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
              {TRUST_STRIP.map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: 999,
                    background: "rgba(16,185,129,.1)",
                    color: "#059669",
                    display: "grid", placeItems: "center"
                  }}><Icon name="check" size={12} stroke={2.6}/></span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "var(--c-text)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ ABOUT PREVIEW ============ */}
      <section className="section" data-screen-label="Home · About preview">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 80, alignItems: "center" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ marginBottom: 28 }}>
                Your reliable outsourcing partner, <span className="serif" style={{ color: "var(--c-mute)" }}>not just a service provider.</span>
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 18, color: "var(--c-text-2)", fontSize: 17, lineHeight: 1.65 }}>
                <p style={{ margin: 0 }}>
                  We help businesses streamline financial and operational processes through structured outsourcing solutions.
                </p>
                <p style={{ margin: 0 }}>
                  Our team combines professional expertise with standardized workflows to ensure accuracy, consistency, and transparency in every task we handle.
                </p>
                <p style={{ margin: 0, fontWeight: 600, color: "var(--c-text)" }}>
                  We don't just complete work; we create operational clarity that supports confident business decisions.
                </p>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 36 }}>
                <button className="btn btn-primary" onClick={() => setPage("about")}>
                  Read our story <Icon name="arrow" size={16} stroke={2} className="arrow" />
                </button>
                <button className="btn btn-outline" onClick={() => setPage("assurance")}>
                  Our assurance framework
                </button>
              </div>
            </div>

            {/* Bento info card */}
            <div className="reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "auto auto", gap: 16 }}>
              <div className="card" style={{ padding: 28, gridColumn: "1 / 3", background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)", color: "#fff", border: "none", overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.4), transparent 60%)" }}/>
                <div style={{ fontSize: 24, lineHeight: 1.3, fontWeight: 600, letterSpacing: "-0.015em", maxWidth: 460 }}>
                  Structure first, execution second. Once a workflow is organized, efficiency naturally follows.
                </div>
              </div>
              <div className="card" style={{ padding: 24 }}>
                <Icon name="layers" size={22} style={{ color: "var(--c-accent)", marginBottom: 14 }}/>
                <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em" }}>
                  <Counter to={7} />+
                </div>
                <div style={{ fontSize: 14, color: "var(--c-mute)", fontWeight: 500, marginTop: 4 }}>
                  Service lines under one roof
                </div>
              </div>
              <div className="card" style={{ padding: 24 }}>
                <Icon name="globe" size={22} style={{ color: "var(--c-accent)", marginBottom: 14 }}/>
                <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.025em" }}>
                  <Counter to={14} />
                </div>
                <div style={{ fontSize: 14, color: "var(--c-mute)", fontWeight: 500, marginTop: 4 }}>
                  Countries we support
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES OVERVIEW ============ */}
      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--c-line)", borderBottom: "1px solid var(--c-line)" }} data-screen-label="Home · Services">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 60, maxWidth: 720, margin: "0 auto 60px" }}>
            <h2 className="h-1" style={{ marginBottom: 16 }}>
              Finance and operations, <span className="grad-text">handled end-to-end.</span>
            </h2>
            <p className="lead" style={{ margin: "0 auto" }}>
              Seven service lines, one accountable team. Every deliverable runs through documented SOPs and review layers.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {SERVICES.map((s, i) => (
              <div key={s.title} className={"card hover reveal" + (i === 0 ? " " : "")} style={{
                padding: 28,
                gridColumn: i === 0 ? "1 / 3" : "auto",
                background: i === 0 ? "linear-gradient(135deg,#0F172A,#1E3A8A)" : "#fff",
                color: i === 0 ? "#fff" : undefined,
                border: i === 0 ? "none" : undefined,
                position: "relative", overflow: "hidden",
                minHeight: 220,
                display: "flex", flexDirection: "column", justifyContent: "space-between"
              }}>
                {i === 0 && <div style={{ position: "absolute", top: -50, right: -50, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.3), transparent 60%)" }}/>}
                <div style={{ position: "relative" }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: 12,
                    background: i === 0 ? "rgba(255,255,255,.1)" : "rgba(16,185,129,.1)",
                    color: i === 0 ? "#34d399" : "var(--c-accent-2)",
                    display: "grid", placeItems: "center", marginBottom: 20,
                    border: i === 0 ? "1px solid rgba(255,255,255,.15)" : "1px solid rgba(16,185,129,.2)"
                  }}>
                    <Icon name={s.icon} size={22} />
                  </div>
                  <h3 className="h-3" style={{ color: i === 0 ? "#fff" : undefined, marginBottom: 10, fontSize: i === 0 ? 22 : 17 }}>
                    {s.title}
                  </h3>
                  <p style={{
                    margin: 0, fontSize: 15, lineHeight: 1.55,
                    color: i === 0 ? "rgba(255,255,255,.84)" : "var(--c-mute)"
                  }}>{s.desc}</p>
                </div>
                <div style={{
                  fontSize: 12, fontWeight: 600, marginTop: 24,
                  color: i === 0 ? "#34d399" : "var(--c-accent-2)",
                  display: "flex", alignItems: "center", gap: 6
                }}>
                  Learn more <Icon name="arrowUR" size={14} stroke={2}/>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
            <button className="btn btn-outline" onClick={() => setPage("services")}>
              View all services <Icon name="arrow" size={16} stroke={2} className="arrow" />
            </button>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="section" data-screen-label="Home · Why us">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 60, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end" }}>
            <div>
              <h2 className="h-1">
                Built to feel like <span className="serif" style={{ color: "var(--c-mute)" }}>your internal team</span> — not an external vendor.
              </h2>
            </div>
            <p className="lead">
              Six principles that turn outsourced work into a dependable extension of your operations.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {WHY_US.map(w => (
              <div key={w.title} className="card hover reveal" style={{ padding: 28 }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 10,
                  background: "var(--c-bg)",
                  border: "1px solid var(--c-line)",
                  color: "var(--c-ink)",
                  display: "grid", placeItems: "center", marginBottom: 22
                }}>
                  <Icon name={w.icon} size={20}/>
                </div>
                <h3 className="h-3" style={{ marginBottom: 8, fontSize: 17 }}>{w.title}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.55 }}>{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW WE WORK ============ */}
      <section className="section" style={{
        background: "var(--c-ink)",
        color: "#fff",
        position: "relative",
        overflow: "hidden"
      }} data-screen-label="Home · Process">
        <div className="grid-bg" />
        {tweaks.showBlobs && <div className="blob teal" style={{ width: 460, height: 460, top: -100, right: -100, opacity: .25 }}/>}
        <div className="container" style={{ position: "relative" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: 70 }}>
            <h2 className="h-1" style={{ color: "#fff", maxWidth: 720, margin: "0 auto" }}>
              A simple <span className="grad-text">four-step</span> workflow that scales with you.
            </h2>
          </div>

          {/* timeline */}
          <div style={{ position: "relative" }}>
            {/* connecting line */}
            <div style={{
              position: "absolute", top: 38, left: "8%", right: "8%",
              height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,.15), rgba(255,255,255,.15), transparent)",
              zIndex: 0
            }}/>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, position: "relative" }}>
              {STEPS.map((s, i) => (
                <div key={s.n} className="reveal" style={{ textAlign: "center" }}>
                  <div style={{
                    width: 76, height: 76, borderRadius: "50%",
                    background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
                    border: "1px solid rgba(255,255,255,.15)",
                    margin: "0 auto 24px",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,.82)",
                    position: "relative",
                    boxShadow: "0 12px 30px -12px rgba(0,0,0,.6)"
                  }}>
                    <div style={{
                      position: "absolute", inset: -1, borderRadius: "50%",
                      background: "conic-gradient(from 180deg, rgba(16,185,129,.6) 0%, transparent 25%, transparent 100%)",
                      mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                      WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                      padding: 1,
                      pointerEvents: "none"
                    }}/>
                    {s.n}
                  </div>
                  <h3 className="h-3" style={{ color: "#fff", marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ margin: 0, fontSize: 15, color: "rgba(255,255,255,.8)", lineHeight: 1.55, maxWidth: 240, marginInline: "auto" }}>
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* What makes us different — sub-section */}
          <div style={{ marginTop: 100, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { t: "You stop managing the work", b: "No more status checks or coordination across people. The workflow moves on its own.", icon: "refresh" },
              { t: "You receive clear information", b: "Organized communication and dependable timelines instead of scattered updates.", icon: "eye" },
              { t: "Your data starts making sense", b: "Clean records and structured reports improve decision-making.", icon: "chart" },
              { t: "Your time returns to you", b: "Operational effort reduces; strategic focus increases.", icon: "clock" },
            ].map((c,i) => (
              <div key={i} className="glass reveal" style={{ padding: 24, borderRadius: 18 }}>
                <Icon name={c.icon} size={20} style={{ color: "#34d399", marginBottom: 14 }}/>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#fff", marginBottom: 8, letterSpacing: "-0.01em" }}>{c.t}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,.82)", lineHeight: 1.55 }}>{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BENEFITS / WHAT YOU GAIN ============ */}
      <section className="section" data-screen-label="Home · Benefits">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 80, alignItems: "center" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ marginBottom: 24 }}>
                Six outcomes you'll feel <span className="serif" style={{ color: "var(--c-mute)" }}>within the first month.</span>
              </h2>
              <p className="lead" style={{ marginBottom: 36 }}>
                The biggest change isn't workload reduction. It's the mental space you gain when operations become reliable.
              </p>
              <button className="btn btn-primary" onClick={() => setPage("assurance")}>
                See the 30-day onboarding <Icon name="arrow" size={16} stroke={2} className="arrow"/>
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {BENEFITS.map((b, i) => (
                <div key={b} className="card reveal" style={{
                  padding: "22px 24px",
                  display: "flex", alignItems: "center", gap: 14,
                  background: i === 0 || i === 3 ? "linear-gradient(135deg, rgba(16,185,129,.06), rgba(20,184,166,.04))" : undefined,
                  borderColor: i === 0 || i === 3 ? "rgba(16,185,129,.2)" : undefined
                }}>
                  <span style={{
                    width: 34, height: 34, borderRadius: 10,
                    background: "var(--c-accent-grad)",
                    color: "#fff",
                    display: "grid", placeItems: "center",
                    flexShrink: 0,
                    boxShadow: "0 6px 16px -6px rgba(16,185,129,.5)"
                  }}>
                    <Icon name="check" size={16} stroke={2.4}/>
                  </span>
                  <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" }}>{b}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIAL SLIDER ============ */}
      <TestimonialSection />

      {/* ============ FAQ ============ */}
      <FAQSection />

      <Footer setPage={setPage} />
    </div>
  );
};

/* ===== Testimonial slider ===== */
const TESTIMONIALS = [
  {
    quote: "ProActive feels like an extension of our finance team — not an external vendor. Month-end closes used to take two weeks; we're down to four days.",
    name: "Anika Mehra",
    role: "Controller · Hartfield Logistics",
    badge: "Logistics · 240 employees"
  },
  {
    quote: "The shift from chasing updates to receiving structured reports changed how I run the business. I make better calls with cleaner numbers.",
    name: "David Kowalski",
    role: "Founder · Northwind Studios",
    badge: "Creative agency · 38 employees"
  },
  {
    quote: "Their SOP discipline is the differentiator. Errors caught upstream, queries consolidated, deliverables on time. Zero supervision overhead.",
    name: "Priya Raghavan",
    role: "Partner · Raghavan & Associates CPA",
    badge: "Accounting firm · 12 partners"
  },
];

const TestimonialSection = () => {
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section className="section" style={{ background: "var(--c-bg)" }} data-screen-label="Home · Testimonials">
      <div className="container">
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 80, alignItems: "center" }}>
          <div>
            <h2 className="h-1" style={{ marginBottom: 24 }}>
              Reliability, in <span className="grad-text">their own words.</span>
            </h2>
            <p className="lead" style={{ marginBottom: 32 }}>
              Long-term partnerships built on consistent delivery, not occasional performance.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setI((i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} style={{
                width: 46, height: 46, borderRadius: 999,
                border: "1px solid var(--c-line)",
                background: "#fff",
                cursor: "pointer",
                display: "grid", placeItems: "center"
              }}><Icon name="chevL" size={18}/></button>
              <button onClick={() => setI((i + 1) % TESTIMONIALS.length)} style={{
                width: 46, height: 46, borderRadius: 999,
                border: "1px solid var(--c-line)",
                background: "#fff",
                cursor: "pointer",
                display: "grid", placeItems: "center"
              }}><Icon name="chevR" size={18}/></button>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: 12 }}>
                {TESTIMONIALS.map((_, j) => (
                  <button key={j} onClick={() => setI(j)} style={{
                    width: j === i ? 22 : 8, height: 8, borderRadius: 4,
                    background: j === i ? "var(--c-accent)" : "var(--c-line)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all .3s ease"
                  }}/>
                ))}
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 48, background: "#fff", position: "relative", overflow: "hidden" }}>
            <Icon name="quote" size={48} style={{ color: "var(--c-accent)", opacity: .2, position: "absolute", top: 24, right: 24 }}/>
            <p style={{
              fontSize: 24, lineHeight: 1.45, letterSpacing: "-0.015em",
              fontWeight: 500, color: "var(--c-text)", margin: 0,
              fontFamily: "var(--font-display)",
              minHeight: 130,
              transition: "opacity .3s ease"
            }} key={i}>
              "{t.quote}"
            </p>
            <div style={{ marginTop: 32, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 999,
                  background: "linear-gradient(135deg, #1E3A8A, #10B981)",
                  display: "grid", placeItems: "center",
                  color: "#fff", fontWeight: 700, fontSize: 18
                }}>
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                  <div style={{ fontSize: 14, color: "var(--c-mute)" }}>{t.role}</div>
                </div>
              </div>
              <div className="tag">{t.badge}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ===== FAQ ===== */
const FAQS = [
  {
    q: "How long does onboarding take?",
    a: "Most engagements are operational within 14 days. The first week focuses on workflow understanding and SOP creation. Week two covers system access, document handover, and parallel-run reconciliation. By day 30 you'll see measurable change."
  },
  {
    q: "What's the typical engagement model?",
    a: "Flexible. Some clients use us as a dedicated team for a full function (e.g., entire AP cycle); others use us for specific tasks (e.g., month-end close only). Pricing is monthly retainer or per-deliverable — whichever creates the most predictable cost for you."
  },
  {
    q: "How do you handle data security?",
    a: "Controlled access workflows, encrypted file exchange, organized document handling, and disciplined behavior protocols. We operate under strict confidentiality practices with documentation discipline at every stage."
  },
  {
    q: "Can we scale up or down quickly?",
    a: "Yes. Our structure allows capacity adjustments without disturbing workflow or quality. You never need urgent hiring or internal restructuring to manage volume changes."
  },
  {
    q: "Which accounting platforms do you work with?",
    a: "QuickBooks, Xero, Sage, NetSuite, Zoho Books, Tally, and most major ERPs. We align to your existing system rather than forcing a migration."
  },
  {
    q: "What happens if something goes wrong?",
    a: "We inform immediately, identify the cause, correct the impact, and improve the process to prevent recurrence. We don't hide issues — we resolve them transparently."
  },
];

const FAQSection = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="section" data-screen-label="Home · FAQ">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "0.7fr 1.3fr", gap: 80, alignItems: "start" }}>
          <div className="reveal">
            <h2 className="h-1" style={{ marginBottom: 24 }}>
              Questions we get <span className="serif" style={{ color: "var(--c-mute)" }}>most often.</span>
            </h2>
            <p className="lead" style={{ marginBottom: 24 }}>
              Don't see your question here? Book a 30-minute discovery call — no slide deck, just a conversation.
            </p>
            <button className="btn btn-outline">
              <Icon name="mail" size={16}/>
              Email our team
            </button>
          </div>

          <div className="reveal">
            {FAQS.map((f, i) => (
              <div key={f.q} style={{
                borderBottom: "1px solid var(--c-line)",
                padding: "4px 0",
              }}>
                <button onClick={() => setOpen(open === i ? -1 : i)} style={{
                  width: "100%",
                  background: "transparent", border: "none", textAlign: "left",
                  padding: "22px 0",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  color: "var(--c-text)"
                }}>
                  <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" }}>{f.q}</span>
                  <span style={{
                    width: 34, height: 34, borderRadius: 999,
                    background: open === i ? "var(--c-accent-grad)" : "var(--c-bg)",
                    color: open === i ? "#fff" : "var(--c-text)",
                    display: "grid", placeItems: "center",
                    transition: "all .3s ease",
                    border: "1px solid " + (open === i ? "transparent" : "var(--c-line)"),
                    flexShrink: 0
                  }}>
                    <Icon name={open === i ? "minus" : "plus"} size={16} stroke={2.4}/>
                  </span>
                </button>
                <div style={{
                  maxHeight: open === i ? 240 : 0,
                  overflow: "hidden",
                  transition: "max-height .4s cubic-bezier(.2,.7,.2,1), padding .4s cubic-bezier(.2,.7,.2,1)",
                  padding: open === i ? "0 0 24px 0" : "0",
                }}>
                  <p style={{ margin: 0, fontSize: 16, color: "var(--c-mute)", lineHeight: 1.65, maxWidth: 720 }}>
                    {f.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Home, TestimonialSection, FAQSection, SERVICES, BENEFITS });
