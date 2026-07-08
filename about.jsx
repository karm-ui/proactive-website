/* About page */

const CORE_VALUES = [
  { icon: "target", title: "Accuracy", body: "Decisions depend on numbers — precision is essential." },
  { icon: "handshake", title: "Ownership", body: "We take responsibility for the work we handle." },
  { icon: "lock", title: "Confidentiality", body: "Information is protected with disciplined handling." },
  { icon: "refresh", title: "Consistency", body: "Reliable output every time, not occasional performance." },
  { icon: "eye", title: "Clarity", body: "Clear communication prevents operational confusion." },
  { icon: "spark", title: "Proactiveness", body: "We act before problems escalate." },
];

const WORKING_MODEL = [
  { n: "01", title: "Requirement Understanding", body: "We study your current workflow and expectations through structured discovery." },
  { n: "02", title: "Process Setup", body: "Secure onboarding and SOP creation, aligned to your existing way of working." },
  { n: "03", title: "Execution", body: "Dedicated team handles daily operations under defined SOPs and review layers." },
  { n: "04", title: "Monitoring & Reporting", body: "Regular updates, structured reports, and performance tracking — without follow-ups." },
];

const BUILT_FOR = [
  { icon: "book", title: "Accounting & CPA Firms", body: "Scale capacity without scaling headcount." },
  { icon: "spark", title: "Startups & Growing Businesses", body: "Build finance maturity from day one." },
  { icon: "layers", title: "Companies Scaling Operations", body: "Reliable infrastructure as you expand." },
  { icon: "headset", title: "Teams Reducing Internal Workload", body: "Free up senior people for higher-value work." },
];

const About = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="About">
      {/* HERO */}
      <section style={{
        background: "var(--c-hero-grad)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        paddingBottom: 140
      }} data-screen-label="About · Hero">
        <div className="hero-bg">
          {tweaks.showBlobs && (
            <>
              <div className="blob teal" style={{ width: 520, height: 520, top: 0, right: -150 }}/>
              <div className="blob emerald" style={{ width: 380, height: 380, bottom: -100, left: -80, opacity: .4, animationDelay: "-8s" }}/>
            </>
          )}
          <div className="grid-bg" />
          {tweaks.showGrain && <div className="grain"/>}
        </div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <Nav page="about" setPage={setPage} dark />
        </div>

        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: 80 }}>
          <div className="reveal" style={{ maxWidth: 920 }}>
            <h1 className="h-display" style={{ color: "#fff", marginBottom: 32 }}>
              We work quietly <span className="serif grad-text">in the background</span> so your business runs smoothly in the foreground.
            </h1>
            <p className="lead" style={{ color: "rgba(255,255,255,.78)", fontSize: 20, maxWidth: 720 }}>
              ProActive Outsourcing LLP is a professional outsourcing partner supporting businesses, accounting firms, and growing organizations with reliable operational and financial process management.
            </p>
          </div>

          {/* Stats row */}
          <div className="reveal" style={{
            marginTop: 80,
            display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0,
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: 24,
            overflow: "hidden",
            background: "rgba(255,255,255,.03)",
            backdropFilter: "blur(20px)"
          }}>
            {[
              { v: 120, suf: "+", l: "Active engagements", s: "Across logistics, SaaS, agencies, CPA firms" },
              { v: 14, suf: "", l: "Countries supported", s: "Aligned to local accounting standards" },
              { v: 99, suf: "%", l: "SLA on-time", s: "Rolling 90-day average" },
              { v: 4, suf: "yr+", l: "Avg client tenure", s: "Long-term partnerships, not transactions" },
            ].map((s, i) => (
              <div key={i} style={{
                padding: 32,
                borderRight: i < 3 ? "1px solid rgba(255,255,255,.08)" : "none"
              }}>
                <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-0.03em", color: "#fff" }}>
                  <Counter to={s.v} suffix={s.suf}/>
                </div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,.85)", fontWeight: 600, marginTop: 4 }}>{s.l}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,.7)", marginTop: 6, lineHeight: 1.45 }}>{s.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPANY STORY */}
      <section className="section" data-screen-label="About · Story">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 80 }}>
            <div className="reveal">
              <h2 className="h-1">
                Outsourcing should feel like adding a <span className="grad-text">dependable internal department.</span>
              </h2>
            </div>
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 22, fontSize: 18, lineHeight: 1.65, color: "var(--c-text-2)" }}>
              <p style={{ margin: 0 }}>
                We were founded with a simple belief: outsourcing should not feel like handing work to an external vendor. It should feel like adding a dependable internal department.
              </p>
              <p style={{ margin: 0 }}>
                Our focus is not only on completing assigned tasks but on building a stable workflow where accuracy, timelines, and communication remain consistent.
              </p>
              <p style={{ margin: 0, fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 26, lineHeight: 1.4, color: "var(--c-ink)", borderLeft: "3px solid var(--c-accent)", paddingLeft: 24 }}>
                Many businesses outsource to save cost. Smart businesses outsource to gain control.
              </p>
              <p style={{ margin: 0 }}>
                By combining trained professionals with structured processes, we help organizations operate with clarity and confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY — big card */}
      <section className="section tight" data-screen-label="About · Philosophy">
        <div className="container">
          <div className="reveal card" style={{
            padding: 0,
            background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 60%, #14B8A6 140%)",
            color: "#fff",
            border: "none",
            borderRadius: 32,
            overflow: "hidden",
            position: "relative"
          }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <div className="grid-bg"/>
              <div className="blob teal" style={{ width: 500, height: 500, top: -150, right: -100, opacity: .35 }}/>
            </div>
            <div style={{ position: "relative", padding: "80px 80px", display: "grid", gridTemplateColumns: "0.4fr 0.6fr", gap: 80, alignItems: "center" }}>
              <div>
                <h2 className="h-1" style={{ color: "#fff" }}>How we think.</h2>
              </div>
              <div>
                <p style={{ fontSize: 22, lineHeight: 1.5, margin: 0, marginBottom: 24, color: "rgba(255,255,255,.9)", fontWeight: 500 }}>
                  Operations become stressful when processes depend on individuals. They become reliable when they depend on systems.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 16, alignItems: "center", padding: 20, background: "rgba(255,255,255,.06)", borderRadius: 16, border: "1px solid rgba(255,255,255,.1)" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--c-accent-grad)", display: "grid", placeItems: "center" }}>
                    <Icon name="cube" size={22}/>
                  </div>
                  <div>
                    <div style={{ fontSize: 14, color: "rgba(255,255,255,.8)", fontWeight: 500, letterSpacing: "0.05em" }}>OUR PHILOSOPHY IS SIMPLE</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em", marginTop: 2, fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
                      Structure first, execution second.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section" data-screen-label="About · Mission & Vision">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div className="reveal card" style={{ padding: 48 }}>
              <Icon name="target" size={28} style={{ color: "var(--c-accent)", marginBottom: 28 }}/>
              <h3 className="h-2" style={{ marginBottom: 20 }}>Simplify business operations.</h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "var(--c-text-2)" }}>
                To simplify business operations by providing dependable, process-driven outsourcing support that improves accuracy, saves management time, and enables confident decision-making.
              </p>
            </div>
            <div className="reveal card" style={{ padding: 48, background: "var(--c-ink)", color: "#fff", border: "none", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -50, right: -50, width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,.35), transparent 65%)" }}/>
              <Icon name="globe" size={28} style={{ color: "#34d399", marginBottom: 28, position: "relative" }}/>
              <h3 className="h-2" style={{ marginBottom: 20, color: "#fff", position: "relative" }}>A globally trusted partner.</h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "rgba(255,255,255,.86)", position: "relative" }}>
                To become a globally trusted outsourcing partner known for reliability, transparency, and long-term professional relationships rather than transactional engagements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--c-line)", borderBottom: "1px solid var(--c-line)" }} data-screen-label="About · Values">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 60, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end" }}>
            <div>
              <h2 className="h-1">
                Principles that <span className="grad-text">guide our work.</span>
              </h2>
            </div>
            <p className="lead">
              Six standards we hold ourselves to — not as marketing copy, but as the daily contract between our team and yours.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 0, border: "1px solid var(--c-line)", borderRadius: 24, overflow: "hidden" }}>
            {CORE_VALUES.map((v, i) => (
              <div key={v.title} className="reveal" style={{
                padding: 28,
                borderRight: i < 5 ? "1px solid var(--c-line)" : "none",
                background: i % 2 ? "#fff" : "#fafbfd",
                transition: "background .25s ease",
                cursor: "default"
              }}
              onMouseEnter={e => e.currentTarget.style.background = "linear-gradient(180deg, rgba(16,185,129,.04), rgba(20,184,166,.02))"}
              onMouseLeave={e => e.currentTarget.style.background = i % 2 ? "#fff" : "#fafbfd"}
              >
                <div style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11, color: "var(--c-mute)", marginBottom: 36,
                  letterSpacing: "0.08em"
                }}>0{i+1}</div>
                <div style={{ color: "var(--c-accent-2)", marginBottom: 16 }}>
                  <Icon name={v.icon} size={22}/>
                </div>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, letterSpacing: "-0.015em", marginBottom: 8 }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--c-mute)", lineHeight: 1.55 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING MODEL — vertical timeline */}
      <section className="section" data-screen-label="About · Working model">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 80 }}>
            <div className="reveal" style={{ position: "sticky", top: 100, alignSelf: "start" }}>
              <h2 className="h-1" style={{ marginBottom: 24 }}>
                How we operate <span className="serif" style={{ color: "var(--c-mute)" }}>daily.</span>
              </h2>
              <p className="lead" style={{ marginBottom: 32 }}>
                A structured environment where tasks follow defined workflows, reviews happen regularly, and communication stays organized.
              </p>
              <div className="card" style={{ padding: 24, background: "linear-gradient(135deg, rgba(16,185,129,.06), rgba(20,184,166,.03))", borderColor: "rgba(16,185,129,.2)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <Icon name="sparkle" size={18} style={{ color: "var(--c-accent-2)" }}/>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--c-accent-2)", letterSpacing: "0.04em" }}>OUR CULTURE</div>
                </div>
                <p style={{ margin: 0, fontSize: 15, color: "var(--c-text)", lineHeight: 1.55 }}>
                  We focus on stability rather than urgency, ensuring your operations remain predictable and stress-free.
                </p>
              </div>
            </div>

            <div className="reveal" style={{ position: "relative", paddingLeft: 40 }}>
              {/* vertical line */}
              <div style={{
                position: "absolute", left: 17, top: 18, bottom: 18,
                width: 2,
                background: "linear-gradient(to bottom, var(--c-accent), var(--c-accent-2), transparent)"
              }}/>
              {WORKING_MODEL.map((step, i) => (
                <div key={step.n} style={{ position: "relative", paddingBottom: 32 }}>
                  <div style={{
                    position: "absolute", left: -39, top: 0,
                    width: 36, height: 36, borderRadius: 999,
                    background: "var(--c-accent-grad)",
                    color: "#fff",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 14, fontWeight: 600,
                    boxShadow: "0 0 0 6px var(--c-bg), 0 8px 20px -6px rgba(16,185,129,.4)"
                  }}>{step.n}</div>
                  <div className="card" style={{ padding: 28 }}>
                    <h3 className="h-3" style={{ marginBottom: 8, fontSize: 19 }}>{step.title}</h3>
                    <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.6 }}>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — five differentiators */}
      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--c-line)" }} data-screen-label="About · Why us">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56, maxWidth: 720, marginInline: "auto" }}>
            <h2 className="h-1">
              We integrate, <span className="serif" style={{ color: "var(--c-mute)" }}>we don't operate externally.</span>
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
            {[
              { t: "We integrate, not operate externally", b: "We align with your workflow instead of forcing you to change your process." },
              { t: "Dedicated team communication", b: "You work with familiar people who understand your business." },
              { t: "Consistency over speed", b: "We prioritize dependable output rather than rushed completion." },
              { t: "Process-driven approach", b: "Every task follows a defined method — reducing errors and dependency." },
              { t: "Proactive coordination", b: "We identify gaps or missing information before they create issues." },
            ].map((c, i) => (
              <div key={i} className="card hover reveal" style={{ padding: 26 }}>
                <div style={{
                  fontFamily: "var(--font-mono)", fontSize: 12,
                  color: "var(--c-accent-2)", fontWeight: 600,
                  marginBottom: 24
                }}>0{i+1}</div>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 10, lineHeight: 1.3 }}>{c.t}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--c-mute)", lineHeight: 1.55 }}>{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROMISE */}
      <section className="section" data-screen-label="About · Promise">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ marginBottom: 28 }}>
                What you can <span className="grad-text">expect from us.</span>
              </h2>
              <p className="lead" style={{ marginBottom: 16 }}>
                When you partner with ProActive Outsourcing LLP, you receive more than service delivery.
              </p>
              <p style={{ fontSize: 17, fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--c-text)", marginTop: 24 }}>
                Our goal is simple: you should never have to worry whether the work is done correctly.
              </p>
            </div>
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { t: "Predictable turnaround time", icon: "clock" },
                { t: "Clear communication", icon: "eye" },
                { t: "Secure handling of information", icon: "shield" },
                { t: "Long-term reliability", icon: "handshake" },
                { t: "Stable operational support", icon: "layers" },
              ].map((p, i) => (
                <div key={p.t} className="card" style={{
                  padding: "22px 26px",
                  display: "flex", alignItems: "center", gap: 18,
                  transform: "translateX(" + (i % 2 ? 0 : -8) + "px)"
                }}>
                  <span style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: "var(--c-bg)",
                    border: "1px solid var(--c-line)",
                    display: "grid", placeItems: "center",
                    color: "var(--c-accent-2)",
                    flexShrink: 0
                  }}>
                    <Icon name={p.icon} size={20}/>
                  </span>
                  <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>{p.t}</div>
                  <Icon name="arrow" size={18} style={{ color: "var(--c-mute-2)", marginLeft: "auto" }}/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BUILT FOR */}
      <section className="section" style={{ background: "var(--c-bg)" }} data-screen-label="About · Built for">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="h-1">Who we work with best.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {BUILT_FOR.map(b => (
              <div key={b.title} className="card hover reveal" style={{ padding: 32, textAlign: "center" }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14,
                  background: "var(--c-accent-grad)",
                  color: "#fff",
                  display: "grid", placeItems: "center",
                  margin: "0 auto 20px",
                  boxShadow: "0 12px 30px -10px rgba(16,185,129,.5)"
                }}>
                  <Icon name={b.icon} size={24}/>
                </div>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 8 }}>{b.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--c-mute)", lineHeight: 1.55 }}>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIDENTIALITY CALLOUT */}
      <section className="section tight" data-screen-label="About · Confidentiality">
        <div className="container">
          <div className="reveal card" style={{
            padding: 56,
            display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 40, alignItems: "center",
            background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
            border: "1px solid var(--c-line)"
          }}>
            <div style={{
              width: 80, height: 80, borderRadius: 20,
              background: "var(--c-ink)",
              color: "#fff",
              display: "grid", placeItems: "center",
              boxShadow: "0 16px 40px -16px rgba(15,23,42,.4)"
            }}>
              <Icon name="shield" size={36}/>
            </div>
            <div>
              <h3 className="h-2" style={{ marginBottom: 12 }}>Trust is not requested. It is maintained through consistent conduct.</h3>
              <p style={{ margin: 0, fontSize: 16, color: "var(--c-mute)", lineHeight: 1.6, maxWidth: 720 }}>
                All work is handled under strict confidentiality practices, controlled access systems, and structured communication channels. We operate as a professional service organization maintaining ethical standards, documentation discipline, and accountability in every engagement.
              </p>
            </div>
            <button className="btn btn-outline" onClick={() => setPage("assurance")}>
              Full assurance <Icon name="arrow" size={16} stroke={2} className="arrow"/>
            </button>
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

Object.assign(window, { About });
