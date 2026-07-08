/* Secondary pages: Careers, Working Model, Onboarding Guide, Process SOPs,
   Security Overview, FAQ, Newsletter */

const SubHero = ({ page, setPage, tweaks, title, lede, children }) => (
  <section style={{
    background: "var(--c-hero-grad)",
    color: "#fff",
    position: "relative",
    overflow: "hidden",
    paddingBottom: 90
  }}>
    <div className="hero-bg">
      {tweaks.showBlobs && (
        <>
          <div className="blob teal" style={{ width: 480, height: 480, top: -60, right: -120 }}/>
          <div className="blob emerald" style={{ width: 360, height: 360, bottom: -120, left: -60, opacity: .4, animationDelay: "-8s" }}/>
        </>
      )}
      <div className="grid-bg"/>
      {tweaks.showGrain && <div className="grain"/>}
    </div>
    <div style={{ position: "relative", zIndex: 2 }}>
      <Nav page={page} setPage={setPage} dark/>
    </div>
    <div className="container" style={{ position: "relative", zIndex: 1, paddingTop: 70 }}>
      <div className="reveal" style={{ maxWidth: 880 }}>
        <h1 className="h-display" style={{ color: "#fff", marginBottom: 26, fontSize: "clamp(38px, 4.6vw, 64px)" }}>{title}</h1>
        {lede && <p className="lead" style={{ color: "rgba(255,255,255,.82)", fontSize: 19, maxWidth: 680 }}>{lede}</p>}
        {children}
      </div>
    </div>
  </section>
);

/* ============ CAREERS ============ */
const OPEN_ROLES = [
  { title: "Senior Accountant", team: "Client Delivery", type: "Full-time · On-site", desc: "Own month-end closes, reconciliations, and financial statement preparation for a portfolio of international clients." },
  { title: "AP / AR Specialist", team: "Client Delivery", type: "Full-time · On-site", desc: "Manage vendor payment cycles and receivables follow-ups with SOP-driven accuracy." },
  { title: "Payroll Executive", team: "Payroll Operations", type: "Full-time · On-site", desc: "Run multi-client payroll cycles with statutory compliance and structured reporting." },
  { title: "Client Operations Coordinator", team: "Engagement Management", type: "Full-time · Hybrid", desc: "Be the structured communication bridge between clients and delivery teams." },
];

const Careers = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="Careers">
      <SubHero page="careers" setPage={setPage} tweaks={tweaks}
        title={<span>Do steady, excellent work — <span className="serif grad-text">and be trusted for it.</span></span>}
        lede="We build careers around process discipline, ownership, and calm execution. If you like work that is structured, reviewed, and respected — you'll like it here."
      />

      <section className="section" data-screen-label="Careers · Culture">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { icon: "process", t: "Structured, not chaotic", b: "Defined workflows, review layers, and predictable schedules. No firefighting culture." },
              { icon: "chart", t: "Growth through mastery", b: "Clear skill paths from executive to reviewer to engagement lead, with training built in." },
              { icon: "handshake", t: "Ownership is rewarded", b: "You own deliverables end-to-end. Reliability is noticed, reviewed, and promoted." },
            ].map(c => (
              <div key={c.t} className="card hover reveal" style={{ padding: 32 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--c-bg)", border: "1px solid var(--c-line)", color: "var(--c-accent-2)", display: "grid", placeItems: "center", marginBottom: 20 }}>
                  <Icon name={c.icon} size={22}/>
                </div>
                <h3 className="h-3" style={{ marginBottom: 10 }}>{c.t}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.6 }}>{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--c-line)", borderBottom: "1px solid var(--c-line)" }} data-screen-label="Careers · Roles">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 48 }}>
            <h2 className="h-1">Open positions.</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {OPEN_ROLES.map(r => (
              <div key={r.title} className="card hover reveal" style={{ padding: "28px 32px", display: "grid", gridTemplateColumns: "1.2fr 2fr auto", gap: 32, alignItems: "center" }}>
                <div>
                  <h3 className="h-3" style={{ marginBottom: 6 }}>{r.title}</h3>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <span className="tag">{r.team}</span>
                    <span className="tag">{r.type}</span>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.6 }}>{r.desc}</p>
                <button className="btn btn-outline btn-sm">Apply <Icon name="arrowUR" size={14} stroke={2}/></button>
              </div>
            ))}
          </div>
          <p className="reveal" style={{ marginTop: 32, fontSize: 15, color: "var(--c-mute)" }}>
            Don't see your role? Write to <a href="mailto:careers@proactiveoutsourcing.com" style={{ color: "var(--c-accent-2)", fontWeight: 600 }}>careers@proactiveoutsourcing.com</a> — we keep strong profiles on file.
          </p>
        </div>
      </section>

      <section className="section" data-screen-label="Careers · Hiring process">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 48 }}>
            <h2 className="h-1">How we hire.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { n: "01", t: "Application review", b: "We read every application. Expect a response within one week." },
              { n: "02", t: "Skills assessment", b: "A practical exercise close to the real work — no trick questions." },
              { n: "03", t: "Team interviews", b: "Two conversations: one on craft, one on working style." },
              { n: "04", t: "Offer & onboarding", b: "Structured 30-day onboarding with a named mentor." },
            ].map(s => (
              <div key={s.n} className="card reveal" style={{ padding: 28 }}>
                <div className="mono" style={{ fontSize: 14, color: "var(--c-accent-2)", fontWeight: 600, marginBottom: 20, letterSpacing: "0.08em" }}>{s.n}</div>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 8 }}>{s.t}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--c-mute)", lineHeight: 1.6 }}>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

/* ============ WORKING MODEL ============ */
const WorkingModel = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="Working Model">
      <SubHero page="workingmodel" setPage={setPage} tweaks={tweaks}
        title={<span>One structured model. <span className="serif grad-text">Predictable every month.</span></span>}
        lede="How an engagement actually runs — from first discovery call to steady-state monthly delivery."
      />

      <section className="section" data-screen-label="Working Model · Steps">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
            {[
              { n: "01", t: "Requirement understanding", b: "We study your current workflow, volumes, systems, and reporting expectations through structured discovery sessions. Output: a documented picture of how your operation works today.", icon: "eye" },
              { n: "02", t: "Process setup", b: "Secure onboarding, access provisioning, and SOP creation — aligned to your existing way of working, not ours. Output: signed-off SOPs and a communication plan.", icon: "layers" },
              { n: "03", t: "Execution", b: "A dedicated team handles daily operations under defined SOPs with internal review layers before anything reaches you. Output: consistent deliverables on agreed timelines.", icon: "process" },
              { n: "04", t: "Monitoring & reporting", b: "Regular status updates, structured reports, and performance tracking. Output: visibility without follow-ups.", icon: "chart" },
            ].map(s => (
              <div key={s.n} className="card hover reveal" style={{ padding: 36 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--c-accent-grad)", color: "#fff", display: "grid", placeItems: "center", boxShadow: "0 10px 24px -8px rgba(16,185,129,.5)" }}>
                    <Icon name={s.icon} size={22}/>
                  </div>
                  <div className="mono" style={{ fontSize: 13, color: "var(--c-mute-2)", letterSpacing: "0.08em" }}>{s.n} / 04</div>
                </div>
                <h3 className="h-3" style={{ marginBottom: 10, fontSize: 20 }}>{s.t}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.65 }}>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--c-line)", borderBottom: "1px solid var(--c-line)" }} data-screen-label="Working Model · Engagement types">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 48, maxWidth: 700 }}>
            <h2 className="h-1" style={{ marginBottom: 16 }}>Three ways to engage.</h2>
            <p className="lead">Pick the structure that matches how much responsibility you want to hand over.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { t: "Dedicated team", b: "A named team owns an entire function — e.g. the full AP cycle or complete bookkeeping. Best for firms replacing internal headcount.", tag: "Most popular" },
              { t: "Function outsourcing", b: "We take over a defined slice — month-end close, payroll runs, or VAT preparation — while your team keeps the rest." },
              { t: "Task-based support", b: "Overflow and seasonal capacity: year-end schedules, audit preparation, backlog clean-ups. Scoped per deliverable." },
            ].map((m, i) => (
              <div key={m.t} className="card hover reveal" style={{
                padding: 36,
                background: i === 0 ? "linear-gradient(135deg,#0F172A,#1E3A8A)" : "#fff",
                color: i === 0 ? "#fff" : undefined,
                border: i === 0 ? "none" : undefined,
                position: "relative", overflow: "hidden"
              }}>
                {i === 0 && <div style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.3), transparent 65%)" }}/>}
                {m.tag && <div style={{ position: "relative", display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#34d399", marginBottom: 14 }}>{m.tag}</div>}
                <h3 className="h-3" style={{ marginBottom: 12, fontSize: 21, color: i === 0 ? "#fff" : undefined, position: "relative" }}>{m.t}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: i === 0 ? "rgba(255,255,255,.84)" : "var(--c-mute)", position: "relative" }}>{m.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-screen-label="Working Model · Rhythm">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 48 }}>
            <h2 className="h-1">The operating rhythm.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { t: "Daily", items: ["Transaction processing", "Query consolidation", "Internal task tracking"] },
              { t: "Weekly", items: ["Status summary to your point of contact", "Open-item and pending-information list", "Workload review"] },
              { t: "Monthly", items: ["Closing and reconciliations", "Management reports", "Process improvement review"] },
            ].map(r => (
              <div key={r.t} className="card reveal" style={{ padding: 32 }}>
                <div className="mono" style={{ fontSize: 12, letterSpacing: "0.14em", color: "var(--c-accent-2)", fontWeight: 600, marginBottom: 20 }}>{r.t.toUpperCase()}</div>
                {r.items.map(it => (
                  <div key={it} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--c-line-2)" }}>
                    <span style={{ color: "var(--c-accent-2)" }}><Icon name="check" size={15} stroke={2.6}/></span>
                    <span style={{ fontSize: 15, fontWeight: 500 }}>{it}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

/* ============ ONBOARDING GUIDE ============ */
const Onboarding = ({ setPage, tweaks }) => {
  useReveal();
  const weeks = [
    { week: "Week 1", title: "Clarity", items: ["Kick-off call and introductions to your named team", "System access and secure document channel setup", "Workflow walkthrough and SOP drafting", "Organized information request — one consolidated list"] },
    { week: "Week 2", title: "Stability", items: ["Parallel run: we process alongside your current setup", "SOP sign-off after your review", "First deliverables under review layers", "Reduced follow-ups as the channel settles"] },
    { week: "Week 3", title: "Visibility", items: ["Backlog and records clean-up completed", "First structured status reports", "Open-item list trending to zero", "Reporting format finalized with you"] },
    { week: "Week 4", title: "Confidence", items: ["Full steady-state ownership of the workflow", "Monthly rhythm confirmed (daily / weekly / monthly)", "Review call: what's working, what to adjust", "You stop monitoring — we keep reporting"] },
  ];
  return (
    <div className="page-fade" data-screen-label="Onboarding Guide">
      <SubHero page="onboarding" setPage={setPage} tweaks={tweaks}
        title={<span>Your first 30 days, <span className="serif grad-text">week by week.</span></span>}
        lede="Onboarding is where outsourcing succeeds or fails. Ours is structured so you always know what happens next — and what we need from you."
      />

      <section className="section" data-screen-label="Onboarding · Timeline">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
            {weeks.map((w, i) => (
              <div key={w.week} className="card hover reveal" style={{ padding: 36 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 999, background: "var(--c-accent-grad)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 16, boxShadow: "0 10px 24px -8px rgba(16,185,129,.5)" }}>{i+1}</div>
                  <div>
                    <div className="mono" style={{ fontSize: 11, color: "var(--c-mute)", letterSpacing: "0.12em" }}>{w.week.toUpperCase()}</div>
                    <h3 className="h-3" style={{ fontSize: 22 }}>{w.title}</h3>
                  </div>
                </div>
                {w.items.map(it => (
                  <div key={it} style={{ display: "flex", gap: 12, alignItems: "start", padding: "9px 0", borderBottom: "1px solid var(--c-line-2)" }}>
                    <span style={{ color: "var(--c-accent-2)", marginTop: 3 }}><Icon name="check" size={15} stroke={2.6}/></span>
                    <span style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.5 }}>{it}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" style={{ background: "#fff", borderTop: "1px solid var(--c-line)" }} data-screen-label="Onboarding · Checklist">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 60, alignItems: "center" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ marginBottom: 20 }}>What we'll need from you.</h2>
              <p className="lead">A short, one-time checklist. We send it as one consolidated request — not a stream of emails.</p>
            </div>
            <div className="reveal card" style={{ padding: 36 }}>
              {[
                "Accounting system access (read or user level)",
                "Bank & credit card statement access or exports",
                "Chart of accounts and prior-period reports",
                "A named point of contact on your side",
                "Existing process notes, if any (optional)",
              ].map((it, i) => (
                <div key={it} style={{ display: "flex", gap: 14, alignItems: "center", padding: "13px 0", borderBottom: i < 4 ? "1px solid var(--c-line-2)" : "none" }}>
                  <span className="mono" style={{ fontSize: 12, color: "var(--c-accent-2)", fontWeight: 600, width: 24 }}>{String(i+1).padStart(2,"0")}</span>
                  <span style={{ fontSize: 15, fontWeight: 500 }}>{it}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

/* ============ PROCESS SOPs ============ */
const SOPs = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="Process SOPs">
      <SubHero page="sops" setPage={setPage} tweaks={tweaks}
        title={<span>Every task follows a <span className="serif grad-text">documented method.</span></span>}
        lede="SOPs — standard operating procedures — are why our output stays consistent regardless of who is at the desk. Here's what goes into one."
      />

      <section className="section" data-screen-label="SOPs · Anatomy">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 70, alignItems: "center" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ marginBottom: 20 }}>Anatomy of a ProActive SOP.</h2>
              <p className="lead" style={{ marginBottom: 20 }}>
                Each SOP is written during onboarding, signed off by you, and versioned as your workflow evolves.
              </p>
              <p style={{ fontSize: 16, color: "var(--c-mute)", lineHeight: 1.65 }}>
                Work handled by a person can pause. Work handled by a process continues — that's the whole point of documenting it.
              </p>
            </div>
            <div className="reveal card" style={{ padding: 0, overflow: "hidden" }}>
              {[
                { t: "Purpose & scope", b: "What the process covers, and what it explicitly does not." },
                { t: "Inputs & sources", b: "Documents, systems, and access needed before work starts." },
                { t: "Step-by-step method", b: "The exact sequence, with screenshots and system paths." },
                { t: "Review layer", b: "Who checks the output, and against which checklist." },
                { t: "Escalation rules", b: "When to pause and ask — mismatches, unusual balances, gaps." },
                { t: "Delivery & reporting", b: "Format, destination, and deadline for the finished output." },
              ].map((s, i) => (
                <div key={s.t} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 18, padding: "20px 28px", borderBottom: i < 5 ? "1px solid var(--c-line-2)" : "none", background: i % 2 ? "var(--c-bg)" : "#fff" }}>
                  <div className="mono" style={{ fontSize: 13, color: "var(--c-accent-2)", fontWeight: 600, paddingTop: 2 }}>{String(i+1).padStart(2,"0")}</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 4 }}>{s.t}</div>
                    <div style={{ fontSize: 14, color: "var(--c-mute)", lineHeight: 1.55 }}>{s.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--c-ink)", color: "#fff", position: "relative", overflow: "hidden" }} data-screen-label="SOPs · Lifecycle">
        <div className="grid-bg"/>
        <div className="container" style={{ position: "relative" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="h-1" style={{ color: "#fff" }}>The SOP lifecycle.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { t: "Draft", b: "Written during onboarding from your workflow walkthrough." },
              { t: "Sign-off", b: "You review and approve before execution begins." },
              { t: "Live", b: "The team executes against it; reviewers check against it." },
              { t: "Improve", b: "Updated whenever your workflow changes or a gap is found." },
            ].map((s, i) => (
              <div key={s.t} className="glass reveal" style={{ padding: 28, borderRadius: 18, textAlign: "center" }}>
                <div className="mono" style={{ fontSize: 12, color: "#34d399", letterSpacing: "0.12em", marginBottom: 12 }}>PHASE {i+1}</div>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 8 }}>{s.t}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "rgba(255,255,255,.8)", lineHeight: 1.55 }}>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

/* ============ SECURITY OVERVIEW ============ */
const Security = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="Security Overview">
      <SubHero page="security" setPage={setPage} tweaks={tweaks}
        title={<span>Security through <span className="serif grad-text">discipline, not promises.</span></span>}
        lede="Your financial data is business-critical. This is how we protect it — in systems, in process, and in daily behavior."
      />

      <section className="section" data-screen-label="Security · Pillars">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
            {[
              { icon: "lock", t: "Access control", b: "Role-based access, least-privilege by default. Access is granted per engagement, reviewed regularly, and revoked immediately when roles change." },
              { icon: "shield", t: "Secure document exchange", b: "Files move through agreed, encrypted channels only — never personal email or ad-hoc links. Every exchange is logged and organized." },
              { icon: "server", t: "Segregated environments", b: "Client data is separated by engagement. Team members access only the clients they are assigned to." },
              { icon: "eye", t: "Behavioral discipline", b: "Clean-desk practice, no local copies, confidentiality agreements for every team member, and documentation discipline at each step." },
            ].map(p => (
              <div key={p.t} className="card hover reveal" style={{ padding: 36 }}>
                <div style={{ width: 50, height: 50, borderRadius: 13, background: "var(--c-ink)", color: "#34d399", display: "grid", placeItems: "center", marginBottom: 22 }}>
                  <Icon name={p.icon} size={23}/>
                </div>
                <h3 className="h-3" style={{ marginBottom: 10, fontSize: 20 }}>{p.t}</h3>
                <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.65 }}>{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" style={{ background: "#fff", borderTop: "1px solid var(--c-line)" }} data-screen-label="Security · Practices">
        <div className="container">
          <div className="reveal card" style={{ padding: 48, display: "grid", gridTemplateColumns: "auto 1fr", gap: 36, alignItems: "center", background: "linear-gradient(135deg, #f8fafc, #fff)" }}>
            <div style={{ width: 76, height: 76, borderRadius: 20, background: "var(--c-ink)", color: "#fff", display: "grid", placeItems: "center" }}>
              <Icon name="shield" size={34}/>
            </div>
            <div>
              <h3 className="h-2" style={{ marginBottom: 12 }}>Confidentiality is maintained through behavior, not just agreements.</h3>
              <p style={{ margin: 0, fontSize: 16, color: "var(--c-mute)", lineHeight: 1.65, maxWidth: 760 }}>
                Agreements set the rules; daily conduct keeps them. Our controls are enforced through review layers and internal tracking — so protection doesn't depend on any single person's judgment. For a detailed security walkthrough specific to your engagement, ask during your consultation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

/* ============ FAQ PAGE ============ */
const FAQPage = ({ setPage, tweaks }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label="FAQ">
      <SubHero page="faq" setPage={setPage} tweaks={tweaks}
        title={<span>Answers, <span className="serif grad-text">before you ask.</span></span>}
        lede="Everything clients usually want to know before starting — onboarding, security, pricing models, and scale."
      />
      <FAQSection />
      <Footer setPage={setPage}/>
    </div>
  );
};

/* ============ NEWSLETTER ============ */
const Newsletter = ({ setPage, tweaks }) => {
  useReveal();
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);
  return (
    <div className="page-fade" data-screen-label="Newsletter">
      <SubHero page="newsletter" setPage={setPage} tweaks={tweaks}
        title={<span>Operational Notes, <span className="serif grad-text">once a month.</span></span>}
        lede="A short, practical email on running finance operations well — closing faster, cleaner records, calmer month-ends. No sales pitches."
      />

      <section className="section" data-screen-label="Newsletter · Signup">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
            <div className="reveal">
              <h2 className="h-1" style={{ marginBottom: 24 }}>What's inside.</h2>
              {[
                { t: "One process idea", b: "A workflow improvement you can apply the same week." },
                { t: "One checklist", b: "Practical, printable — month-end, VAT prep, audit readiness." },
                { t: "One number to watch", b: "A metric worth tracking, and what 'good' looks like." },
              ].map((it, i) => (
                <div key={it.t} style={{ display: "grid", gridTemplateColumns: "44px 1fr", gap: 18, padding: "18px 0", borderBottom: i < 2 ? "1px solid var(--c-line)" : "none" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 11, background: "var(--c-accent-grad)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>{i+1}</div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 4 }}>{it.t}</div>
                    <div style={{ fontSize: 15, color: "var(--c-mute)", lineHeight: 1.6 }}>{it.b}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal card" style={{ padding: 44, background: "linear-gradient(135deg,#0F172A,#1E3A8A)", color: "#fff", border: "none", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,.35), transparent 65%)" }}/>
              <div style={{ position: "relative" }}>
                <Icon name="mail" size={28} style={{ color: "#34d399", marginBottom: 20 }}/>
                <h3 className="h-2" style={{ color: "#fff", marginBottom: 12 }}>Subscribe free.</h3>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,.84)", lineHeight: 1.6, marginBottom: 28 }}>
                  One email a month. Unsubscribe anytime — the link is in every issue.
                </p>
                {sent ? (
                  <div className="glass" style={{ padding: 20, display: "flex", gap: 14, alignItems: "center", borderRadius: 14 }}>
                    <span style={{ width: 34, height: 34, borderRadius: 999, background: "rgba(16,185,129,.25)", display: "grid", placeItems: "center", color: "#34d399" }}><Icon name="check" size={17} stroke={2.4}/></span>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>You're in. First issue arrives next month.</span>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <input type="email" required placeholder="your@company.com" value={email} onChange={e => setEmail(e.target.value)} style={{
                      background: "rgba(255,255,255,.08)",
                      border: "1px solid rgba(255,255,255,.15)",
                      borderRadius: 12, padding: "15px 18px",
                      color: "#fff", fontSize: 15, fontFamily: "inherit", outline: "none"
                    }}/>
                    <button className="btn btn-accent" type="submit" style={{ justifyContent: "center" }}>
                      Subscribe <Icon name="arrow" size={16} stroke={2} className="arrow"/>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight" style={{ background: "#fff", borderTop: "1px solid var(--c-line)" }} data-screen-label="Newsletter · Past issues">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 36 }}>
            <h2 className="h-2">Recent issues.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { d: "June 2026", t: "Closing in 4 days instead of 14", b: "The sequencing change that removes month-end bottlenecks." },
              { d: "May 2026", t: "The consolidated query habit", b: "Why one organized list beats forty emails — and how to start it." },
              { d: "April 2026", t: "Aging reports people actually read", b: "A one-page AR format that gets invoices paid faster." },
            ].map(iss => (
              <div key={iss.d} className="card hover reveal" style={{ padding: 30, cursor: "pointer" }}>
                <div className="mono" style={{ fontSize: 12, color: "var(--c-mute)", letterSpacing: "0.1em", marginBottom: 14 }}>{iss.d.toUpperCase()}</div>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: "-0.015em", marginBottom: 8, lineHeight: 1.3 }}>{iss.t}</h3>
                <p style={{ margin: 0, fontSize: 14, color: "var(--c-mute)", lineHeight: 1.6 }}>{iss.b}</p>
                <div style={{ marginTop: 18, fontSize: 14, fontWeight: 600, color: "var(--c-accent-2)", display: "flex", alignItems: "center", gap: 6 }}>
                  Read issue <Icon name="arrowUR" size={14} stroke={2}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer setPage={setPage}/>
    </div>
  );
};

Object.assign(window, { SubHero, Careers, WorkingModel, Onboarding, SOPs, Security, FAQPage, Newsletter });
