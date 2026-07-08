/* Assurance page */

const ASSURANCE_PILLARS = [
  { icon: "eye", title: "We understand before we execute", body: "We learn your workflow, expectations, and reporting preferences. Instead of asking you to adjust to our system, we align our process with your way of working.", note: "Correct execution starts with correct understanding." },
  { icon: "process", title: "Process stability over individual dependency", body: "Work handled by a person can pause. Work handled by a process continues. Every activity follows documented steps, internal review layers, and structured tracking.", note: "Your operations remain stable as workload changes." },
  { icon: "headset", title: "Clear & structured communication", body: "Defined channels, predictable response timelines, regular progress updates, direct access to responsible team members.", note: "Clarity prevents follow-ups." },
  { icon: "handshake", title: "Accountability at every stage", body: "Each task has ownership. Each deliverable has responsibility. We track progress internally so you don't have to monitor work manually.", note: "Your role is decision-making — not supervision." },
  { icon: "lock", title: "Data security & confidential handling", body: "Disciplined handling practices, controlled access workflows, and organized document exchange procedures keep information protected.", note: "Confidentiality is maintained through behavior, not just agreements." },
  { icon: "spark", title: "Proactive problem identification", body: "We actively review data to identify missing information, mismatches, unusual balances, and incomplete records.", note: "Prevention creates reliability." },
  { icon: "refresh", title: "Consistency over occasional performance", body: "Our goal is not to impress once. It's to remain dependable every month, regardless of workload or timeline pressure.", note: "Predictability builds confidence." },
  { icon: "layers", title: "Scalable support", body: "Our structure allows capacity adjustments without disturbing workflow or quality.", note: "No urgent hiring or restructuring needed." },
  { icon: "globe", title: "Long-term partnership approach", body: "We measure success by how smoothly your operations run after working with us, not by tasks completed.", note: "When coordination reduces and confidence increases — it's working." },
];

const ONBOARDING_WEEKS = [
  { week: "Week 1", title: "Clarity", body: "Structured onboarding and organized information requests.", icon: "eye" },
  { week: "Week 2", title: "Stability", body: "Reduced follow-ups and smoother workflow movement.", icon: "process" },
  { week: "Week 3", title: "Visibility", body: "Cleaner records and clearer reports.", icon: "chart" },
  { week: "Week 4", title: "Confidence", body: "Reliable updates and reduced operational stress.", icon: "shield" },
];

const Assurance = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="Assurance">
      {/* HERO */}
      <section style={{
        background: "var(--c-hero-grad)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        paddingBottom: 120
      }} data-screen-label="Assurance · Hero">
        <div className="hero-bg">
          {tweaks.showBlobs && (
            <>
              <div className="blob emerald" style={{ width: 460, height: 460, top: -80, right: 200 }}/>
              <div className="blob teal" style={{ width: 520, height: 520, top: 80, left: -150, animationDelay: "-6s" }}/>
            </>
          )}
          <div className="grid-bg"/>
          {tweaks.showGrain && <div className="grain"/>}
        </div>
        <div style={{ position: "relative", zIndex: 2 }}>
          <Nav page="assurance" setPage={setPage} dark/>
        </div>
        <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: 80 }}>
          <div className="reveal" style={{ maxWidth: 920 }}>
            <h1 className="h-display" style={{ color: "#fff", marginBottom: 32 }}>
              Outsourcing succeeds <span className="serif grad-text">only when supervision becomes unnecessary.</span>
            </h1>
            <p className="lead" style={{ color: "rgba(255,255,255,.78)", fontSize: 19, maxWidth: 700, marginBottom: 28 }}>
              Our responsibility is not limited to completing assigned work. Our responsibility is to make your operations dependable.
            </p>
            <div className="glass" style={{ padding: 24, maxWidth: 540, borderRadius: 18, display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, alignItems: "center" }}>
              <Icon name="quote" size={28} style={{ color: "#34d399" }}/>
              <div>
                <div style={{ fontSize: 17, color: "#fff", lineHeight: 1.5, fontFamily: "var(--font-serif)", fontStyle: "italic" }}>
                  A good outsourcing partner reduces effort. A reliable outsourcing partner removes uncertainty.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9 PILLARS - bento layout */}
      <section className="section" data-screen-label="Assurance · Pillars">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 56, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end" }}>
            <div>
              <h2 className="h-1">
                How we understand, execute, communicate, <span className="grad-text">and support you every day.</span>
              </h2>
            </div>
            <p className="lead">
              This framework defines our working model — built around one principle: reduce effort, remove uncertainty.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gridAutoRows: "minmax(200px, auto)", gap: 16 }}>
            {ASSURANCE_PILLARS.map((p, i) => {
              // Bento sizing
              const spans = [
                { col: "span 3", row: "span 1" }, // 0
                { col: "span 3", row: "span 1" }, // 1
                { col: "span 2", row: "span 1" }, // 2
                { col: "span 2", row: "span 1" }, // 3
                { col: "span 2", row: "span 1" }, // 4
                { col: "span 3", row: "span 1" }, // 5
                { col: "span 3", row: "span 1" }, // 6
                { col: "span 3", row: "span 1" }, // 7
                { col: "span 3", row: "span 1" }, // 8
              ];
              const dark = [0, 4, 7].includes(i);
              return (
                <div key={p.title} className="card hover reveal" style={{
                  gridColumn: spans[i].col,
                  gridRow: spans[i].row,
                  padding: 32,
                  background: dark ? "linear-gradient(135deg, #0F172A, #1E3A8A)" : "#fff",
                  color: dark ? "#fff" : undefined,
                  border: dark ? "none" : undefined,
                  position: "relative", overflow: "hidden",
                  display: "flex", flexDirection: "column"
                }}>
                  {dark && <div style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.3), transparent 65%)" }}/>}
                  <div style={{ display: "flex", alignItems: "start", justifyContent: "space-between", marginBottom: 20, position: "relative" }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 11,
                      background: dark ? "rgba(255,255,255,.1)" : "var(--c-bg)",
                      border: dark ? "1px solid rgba(255,255,255,.15)" : "1px solid var(--c-line)",
                      color: dark ? "#34d399" : "var(--c-accent-2)",
                      display: "grid", placeItems: "center"
                    }}>
                      <Icon name={p.icon} size={20}/>
                    </div>
                    <div className="mono" style={{
                      fontSize: 11,
                      color: dark ? "rgba(255,255,255,.4)" : "var(--c-mute-2)",
                      letterSpacing: "0.1em"
                    }}>0{i+1}/09</div>
                  </div>
                  <h3 style={{
                    margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: "-0.015em",
                    marginBottom: 10, lineHeight: 1.3,
                    color: dark ? "#fff" : undefined,
                    position: "relative"
                  }}>{p.title}</h3>
                  <p style={{
                    margin: 0, fontSize: 15, lineHeight: 1.55,
                    color: dark ? "rgba(255,255,255,.84)" : "var(--c-mute)",
                    position: "relative"
                  }}>{p.body}</p>
                  <div style={{
                    marginTop: 16, paddingTop: 16,
                    borderTop: "1px solid " + (dark ? "rgba(255,255,255,.1)" : "var(--c-line)"),
                    fontSize: 14,
                    fontStyle: "italic",
                    fontFamily: "var(--font-serif)",
                    color: dark ? "#34d399" : "var(--c-accent-2)",
                    position: "relative"
                  }}>
                    {p.note}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DATA SECURITY VISUAL */}
      <section className="section" style={{ background: "var(--c-ink)", color: "#fff", position: "relative", overflow: "hidden" }} data-screen-label="Assurance · Security">
        <div className="grid-bg"/>
        {tweaks.showBlobs && <div className="blob emerald" style={{ width: 500, height: 500, top: -100, right: -100, opacity: .25 }}/>}
        <div className="container" style={{ position: "relative" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ color: "#fff", marginBottom: 24 }}>
                Confidentiality is maintained through <span className="grad-text">behavior, not just agreements.</span>
              </h2>
              <p className="lead" style={{ color: "rgba(255,255,255,.86)", marginBottom: 32 }}>
                Financial and operational data is sensitive and business-critical. We maintain disciplined handling practices, controlled access workflows, and organized document exchange procedures.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { icon: "lock", t: "Controlled access workflows" },
                  { icon: "shield", t: "Encrypted file exchange" },
                  { icon: "eye", t: "Audit-logged actions" },
                  { icon: "server", t: "Segregated data environments" },
                ].map(s => (
                  <div key={s.t} className="glass" style={{ padding: 16, display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ color: "#34d399" }}><Icon name={s.icon} size={18}/></span>
                    <span style={{ fontSize: 15, color: "#fff", fontWeight: 500 }}>{s.t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security diagram */}
            <div className="reveal" style={{ position: "relative", aspectRatio: "1 / 1", maxWidth: 480, marginInline: "auto", width: "100%" }}>
              <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
                <defs>
                  <radialGradient id="secGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.4"/>
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0"/>
                  </radialGradient>
                </defs>
                {/* Concentric rings */}
                {[80, 140, 200].map((r, i) => (
                  <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1" strokeDasharray={i === 0 ? "0" : "4 4"}>
                    <animateTransform attributeName="transform" type="rotate" from={`0 200 200`} to={`360 200 200`} dur={`${20 + i*10}s`} repeatCount="indefinite"/>
                  </circle>
                ))}
                {/* glow */}
                <circle cx="200" cy="200" r="110" fill="url(#secGrad)"/>
                {/* center shield */}
                <circle cx="200" cy="200" r="60" fill="#0F172A" stroke="#10B981" strokeWidth="2"/>
                <path d="M200 175 L218 183 L218 200 C218 213 200 224 200 224 C200 224 182 213 182 200 L182 183 Z" fill="none" stroke="#10B981" strokeWidth="2"/>
                <path d="M193 200 L198 205 L208 192" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                {/* orbital dots */}
                {[
                  { a: 0, l: "ACCESS" },
                  { a: 60, l: "ENCRYPT" },
                  { a: 120, l: "AUDIT" },
                  { a: 180, l: "BACKUP" },
                  { a: 240, l: "ISOLATE" },
                  { a: 300, l: "REVIEW" },
                ].map((d, i) => {
                  const rad = (d.a * Math.PI) / 180;
                  const r = 140;
                  const x = 200 + Math.cos(rad) * r;
                  const y = 200 + Math.sin(rad) * r;
                  return (
                    <g key={i}>
                      <circle cx={x} cy={y} r="6" fill="#14B8A6" />
                      <circle cx={x} cy={y} r="14" fill="none" stroke="rgba(20,184,166,.3)" strokeWidth="1"/>
                      <text x={x} y={y - 22} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,.8)" fontFamily="var(--font-mono)" letterSpacing="1">{d.l}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNICATION + EXPECTATIONS */}
      <section className="section" data-screen-label="Assurance · Communication">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div className="reveal card" style={{ padding: 40 }}>
              <h3 className="h-2" style={{ marginBottom: 16 }}>Structured. Consolidated. Minimal interruption.</h3>
              <p style={{ fontSize: 15, color: "var(--c-mute)", lineHeight: 1.6, marginBottom: 24 }}>
                We follow a structured communication approach to avoid chaos. The goal is minimal interruption to your working day.
              </p>
              {[
                "Organized information requests",
                "Consolidated queries instead of scattered messages",
                "Status-based updates instead of random follow-ups",
                "Professional and concise communication",
              ].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--c-line-2)" }}>
                  <span style={{ color: "var(--c-accent-2)" }}><Icon name="check" size={16} stroke={2.6}/></span>
                  <span style={{ fontSize: 15, fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
            <div className="reveal card" style={{ padding: 40, background: "linear-gradient(135deg, #f8fafc 0%, #fff 100%)" }}>
              <h3 className="h-2" style={{ marginBottom: 16 }}>Reliable outsourcing is a two-way structure.</h3>
              <p style={{ fontSize: 15, color: "var(--c-mute)", lineHeight: 1.6, marginBottom: 24 }}>
                When both sides follow a structure, operations remain smooth.
              </p>
              {[
                "Timely sharing of required information",
                "Clarity on expectations and deadlines",
                "A defined point of contact",
                "Communication of workflow changes",
              ].map(t => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--c-line-2)" }}>
                  <span style={{ color: "var(--c-ink-2)" }}><Icon name="arrow" size={16} stroke={2.4}/></span>
                  <span style={{ fontSize: 15, fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHEN THINGS DON'T GO AS PLANNED */}
      <section className="section" data-screen-label="Assurance · Errors">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48, maxWidth: 700, marginInline: "auto" }}>
            <h2 className="h-1">
              No system is perfect. <span className="serif" style={{ color: "var(--c-mute)" }}>Response matters.</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { n: "01", t: "Inform immediately", b: "No hiding, no delays in surfacing the issue." },
              { n: "02", t: "Identify the cause", b: "Root cause analysis — not just symptom triage." },
              { n: "03", t: "Correct the impact", b: "Fix what's broken before moving forward." },
              { n: "04", t: "Improve the process", b: "Update SOPs to prevent recurrence." },
            ].map((s, i) => (
              <div key={s.n} className="card reveal" style={{ padding: 28, position: "relative" }}>
                <div className="mono" style={{ fontSize: 15, color: "var(--c-accent-2)", fontWeight: 600, marginBottom: 24, letterSpacing: "0.08em" }}>{s.n}</div>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 8 }}>{s.t}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--c-mute)", lineHeight: 1.55 }}>{s.b}</p>
                {i < 3 && (
                  <Icon name="chevR" size={20} style={{
                    position: "absolute", top: "50%", right: -18, color: "var(--c-mute-2)",
                    transform: "translateY(-50%)",
                    background: "var(--c-bg)", borderRadius: 999,
                    padding: 4,
                    zIndex: 1
                  }}/>
                )}
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, color: "var(--c-text)", margin: 0 }}>
              We don't hide issues. We resolve them transparently.
            </p>
          </div>
        </div>
      </section>

      {/* 30-DAY TIMELINE */}
      <section className="section" style={{ background: "var(--c-bg)" }} data-screen-label="Assurance · 30 days">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56, maxWidth: 720, marginInline: "auto" }}>
            <h2 className="h-1" style={{ marginBottom: 16 }}>
              The biggest change isn't workload. It's <span className="grad-text">mental space gained.</span>
            </h2>
          </div>

          <div style={{ position: "relative" }}>
            {/* connecting timeline */}
            <div style={{
              position: "absolute", top: 60, left: "10%", right: "10%",
              height: 4, borderRadius: 4,
              background: "linear-gradient(to right, var(--c-ink-2), var(--c-accent), var(--c-accent-2), var(--c-emerald))",
              zIndex: 0
            }}/>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, position: "relative" }}>
              {ONBOARDING_WEEKS.map((w, i) => (
                <div key={w.week} className="reveal" style={{ textAlign: "center", position: "relative" }}>
                  {/* tick marker */}
                  <div style={{
                    width: 24, height: 24, borderRadius: 999,
                    background: "#fff",
                    border: "4px solid var(--c-accent)",
                    margin: "48px auto 0",
                    position: "relative", zIndex: 1,
                    boxShadow: "0 0 0 6px var(--c-bg)"
                  }}/>
                  <div className="card" style={{ padding: 28, marginTop: 28, textAlign: "left" }}>
                    <div className="mono" style={{ fontSize: 11, color: "var(--c-mute)", letterSpacing: "0.1em", marginBottom: 8 }}>
                      {w.week.toUpperCase()}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                      <span style={{ color: "var(--c-accent-2)" }}><Icon name={w.icon} size={20}/></span>
                      <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{w.title}</h3>
                    </div>
                    <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.55 }}>{w.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE EXPECTATIONS */}
      <section className="section tight" data-screen-label="Assurance · Service expectations">
        <div className="container">
          <div className="reveal card" style={{
            padding: 64,
            background: "linear-gradient(135deg, #0F172A, #1E3A8A)",
            color: "#fff",
            border: "none",
            borderRadius: 28,
            position: "relative",
            overflow: "hidden"
          }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <div className="grid-bg"/>
              <div className="blob emerald" style={{ width: 380, height: 380, bottom: -120, left: -80, opacity: .25 }}/>
              <div className="blob teal" style={{ width: 380, height: 380, top: -120, right: -80, opacity: .25 }}/>
            </div>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 60, alignItems: "center" }}>
              <div>
                <h3 className="h-1" style={{ color: "#fff", marginBottom: 20 }}>Our working commitment.</h3>
                <p className="lead" style={{ color: "rgba(255,255,255,.86)" }}>
                  We aim to create a working environment where you no longer need to monitor progress.
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { t: "Predictable turnaround timelines", icon: "clock" },
                  { t: "Consistent quality checks", icon: "check" },
                  { t: "Organized documentation handling", icon: "book" },
                  { t: "Continuous process improvement", icon: "refresh" },
                ].map(s => (
                  <div key={s.t} className="glass" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 16 }}>
                    <Icon name={s.icon} size={22} style={{ color: "#34d399" }}/>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#fff", letterSpacing: "-0.01em", lineHeight: 1.4 }}>
                      {s.t}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING ONE-LINER */}
      <section className="section" data-screen-label="Assurance · Commitment">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 880, marginInline: "auto" }}>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 4.5vw, 64px)",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              margin: 0,
              marginBottom: 16
            }}>
              We don't just complete tasks.
            </h2>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(36px, 4.5vw, 64px)",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              margin: 0,
              marginBottom: 48
            }}>
              We make your operations <span className="grad-text">dependable.</span>
            </h2>
            <button className="btn btn-accent" onClick={() => setPage("schedule")}>
              Schedule your free consultation <Icon name="arrow" size={16} stroke={2} className="arrow"/>
            </button>
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

Object.assign(window, { Assurance });
