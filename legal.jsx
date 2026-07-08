/* Legal + utility pages: Privacy, Terms, Status, Schedule a Call */

/* Shared doc-style layout for legal pages */
const LegalDoc = ({ page, setPage, tweaks, title, updated, sections }) => {
  useReveal();
  return (
    <div className="page-fade" data-screen-label={title}>
      <SubHero page={page} setPage={setPage} tweaks={tweaks}
        title={title}
        lede={`Last updated: ${updated}`}
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          {sections.map((s, i) => (
            <div key={s.h} className="reveal" style={{ marginBottom: 48 }}>
              <h2 className="h-2" style={{ marginBottom: 16, display: "flex", gap: 16, alignItems: "baseline" }}>
                <span className="mono" style={{ fontSize: 14, color: "var(--c-accent-2)", fontWeight: 600 }}>{String(i+1).padStart(2,"0")}</span>
                {s.h}
              </h2>
              {s.p.map((para, j) => (
                <p key={j} style={{ fontSize: 16, lineHeight: 1.7, color: "var(--c-text-2)", marginBottom: 14 }}>{para}</p>
              ))}
              {s.list && (
                <ul style={{ margin: "8px 0 0", paddingLeft: 22, display: "flex", flexDirection: "column", gap: 8 }}>
                  {s.list.map(li => <li key={li} style={{ fontSize: 16, lineHeight: 1.6, color: "var(--c-text-2)" }}>{li}</li>)}
                </ul>
              )}
            </div>
          ))}
          <div className="card" style={{ padding: 32, background: "var(--c-bg)", marginTop: 24 }}>
            <p style={{ margin: 0, fontSize: 15, color: "var(--c-mute)", lineHeight: 1.65 }}>
              Questions about this document? Contact us at <a href="mailto:info@proactiveoutsourcing.com" style={{ color: "var(--c-accent-2)", fontWeight: 600 }}>info@proactiveoutsourcing.com</a>.
            </p>
          </div>
        </div>
      </section>
      <Footer setPage={setPage}/>
    </div>
  );
};

const Privacy = ({ setPage, tweaks }) => (
  <LegalDoc page="privacy" setPage={setPage} tweaks={tweaks}
    title="Privacy Policy" updated="July 2026"
    sections={[
      { h: "Information we collect", p: [
        "We collect information you provide directly: contact details submitted through consultation forms, newsletter subscriptions, and correspondence (name, work email, company name, and message content).",
        "During an engagement, we process financial and operational data that clients share with us for service delivery. This data is processed solely under the client's instructions and the terms of the engagement agreement."
      ]},
      { h: "How we use information", p: ["We use collected information to:"], list: [
        "Respond to enquiries and schedule consultations",
        "Deliver contracted services and communicate about engagements",
        "Send the newsletter to subscribers (opt-in only, unsubscribe anytime)",
        "Improve our processes and service quality",
      ]},
      { h: "Client data handling", p: [
        "Client financial data is accessed only by team members assigned to that engagement, under role-based access controls. We do not sell, rent, or share client data with third parties except as required to deliver the service or comply with law.",
        "Data is exchanged only through agreed, secure channels and retained only as long as the engagement and applicable regulations require."
      ]},
      { h: "Cookies & analytics", p: [
        "Our website uses minimal, privacy-respecting analytics to understand aggregate visitor behavior. We do not use advertising trackers or sell visitor data."
      ]},
      { h: "Your rights", p: [
        "You may request access to, correction of, or deletion of your personal information at any time by contacting us. Newsletter subscribers can unsubscribe via the link in every email."
      ]},
      { h: "Changes to this policy", p: [
        "We may update this policy as our practices evolve. Material changes will be noted on this page with a revised 'last updated' date."
      ]},
    ]}
  />
);

const Terms = ({ setPage, tweaks }) => (
  <LegalDoc page="terms" setPage={setPage} tweaks={tweaks}
    title="Terms of Service" updated="July 2026"
    sections={[
      { h: "Agreement", p: [
        "These terms govern use of the ProActive Outsourcing LLP website and the general framework of our services. Specific engagements are governed by individually signed engagement agreements, which take precedence over these terms."
      ]},
      { h: "Services", p: [
        "ProActive Outsourcing LLP provides outsourced accounting, payroll, compliance-support, and back-office services. Scope, deliverables, timelines, and fees for any engagement are defined in the engagement agreement.",
        "We provide processing and preparation support. We are not a licensed audit firm or legal advisor; statutory filings and attestations remain the responsibility of the client's appointed professionals unless expressly agreed."
      ]},
      { h: "Client responsibilities", p: ["Reliable delivery depends on a two-way structure. Clients agree to provide:"], list: [
        "Timely, accurate information required for the work",
        "A defined point of contact",
        "Notice of workflow or system changes that affect delivery",
      ]},
      { h: "Confidentiality", p: [
        "Both parties agree to keep non-public information confidential. Our confidentiality practices are described in the Security Overview and are reinforced by individual agreements with every team member."
      ]},
      { h: "Liability", p: [
        "We stand behind our work: errors we cause are corrected at our cost, and our four-step resolution process (inform, identify, correct, improve) applies to every issue. Total liability for any engagement is capped as defined in the engagement agreement."
      ]},
      { h: "Termination", p: [
        "Either party may end an engagement per the notice terms in the engagement agreement. On termination we complete an orderly handover of records, working files, and documentation."
      ]},
    ]}
  />
);

/* ============ STATUS ============ */
const StatusPage = ({ setPage, tweaks }) => {
  useReveal();
  const systems = [
    { name: "Client delivery operations", note: "Bookkeeping, AP/AR, payroll processing" },
    { name: "Communication channels", note: "Email, client portal, scheduled calls" },
    { name: "Secure document exchange", note: "Encrypted file transfer" },
    { name: "Reporting & deliverables", note: "Monthly reports and status updates" },
  ];
  return (
    <div className="page-fade" data-screen-label="Status">
      <SubHero page="status" setPage={setPage} tweaks={tweaks}
        title={<span>All systems <span className="serif grad-text">operational.</span></span>}
        lede="Live operational status of our delivery, communication, and document-exchange systems."
      >
        <div style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 18px", borderRadius: 999, background: "rgba(16,185,129,.15)", border: "1px solid rgba(16,185,129,.35)" }}>
          <span style={{ width: 9, height: 9, borderRadius: 999, background: "#34d399", boxShadow: "0 0 0 4px rgba(52,211,153,.2)" }}/>
          <span style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Operating normally · Updated 5 minutes ago</span>
        </div>
      </SubHero>

      <section className="section" data-screen-label="Status · Systems">
        <div className="container" style={{ maxWidth: 980 }}>
          <div className="reveal card" style={{ padding: 0, overflow: "hidden" }}>
            {systems.map((s, i) => (
              <div key={s.name} style={{
                display: "grid", gridTemplateColumns: "1fr auto auto", gap: 24, alignItems: "center",
                padding: "24px 32px",
                borderBottom: i < systems.length - 1 ? "1px solid var(--c-line-2)" : "none"
              }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>{s.name}</div>
                  <div style={{ fontSize: 14, color: "var(--c-mute)", marginTop: 2 }}>{s.note}</div>
                </div>
                {/* 90-day uptime bars */}
                <div style={{ display: "flex", gap: 2, alignItems: "flex-end" }}>
                  {Array.from({ length: 45 }).map((_, j) => (
                    <div key={j} style={{ width: 4, height: 20, borderRadius: 1, background: "#10B981", opacity: j === 17 || j === 33 ? .35 : .85 }}/>
                  ))}
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 999, background: "#10B981" }}/>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "var(--c-emerald-2)" }}>Operational</span>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 24 }}>
            {[
              { v: "99.4%", l: "SLA on-time delivery", s: "Rolling 90 days" },
              { v: "< 4h", l: "Avg response time", s: "Business hours" },
              { v: "0", l: "Open incidents", s: "Right now" },
            ].map(k => (
              <div key={k.l} className="card" style={{ padding: 28, textAlign: "center" }}>
                <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", color: "var(--c-ink)" }}>{k.v}</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{k.l}</div>
                <div style={{ fontSize: 13, color: "var(--c-mute)", marginTop: 2 }}>{k.s}</div>
              </div>
            ))}
          </div>

          <div className="reveal card" style={{ padding: 28, marginTop: 24, background: "var(--c-bg)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--c-mute)", marginBottom: 14 }}>Recent notices</div>
            {[
              { d: "Jun 28, 2026", t: "Scheduled maintenance on the document-exchange portal completed (02:00–03:00 UTC). No client impact." },
              { d: "May 12, 2026", t: "Brief email delivery delay (~40 min) due to provider issue. All messages delivered; no data affected." },
            ].map(n => (
              <div key={n.d} style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 18, padding: "12px 0", borderBottom: "1px solid var(--c-line-2)" }}>
                <span className="mono" style={{ fontSize: 13, color: "var(--c-mute)" }}>{n.d}</span>
                <span style={{ fontSize: 15, color: "var(--c-text-2)", lineHeight: 1.55 }}>{n.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer setPage={setPage}/>
    </div>
  );
};

/* ============ SCHEDULE A CALL ============ */
const Schedule = ({ setPage, tweaks }) => {
  useReveal();
  const [form, setForm] = React.useState({ name: "", email: "", company: "", service: "Accounting & Bookkeeping", slot: "", message: "" });
  const [sent, setSent] = React.useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const slots = ["Mon 10:00", "Mon 15:00", "Tue 11:00", "Wed 09:30", "Wed 16:00", "Thu 14:00", "Fri 10:30"];
  const fieldStyle = {
    width: "100%", boxSizing: "border-box",
    background: "#fff", border: "1px solid var(--c-line)",
    borderRadius: 12, padding: "14px 16px",
    fontSize: 15, fontFamily: "inherit", color: "var(--c-text)",
    outline: "none"
  };
  const labelStyle = { fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", color: "var(--c-text-2)", marginBottom: 8, display: "block" };
  return (
    <div className="page-fade" data-screen-label="Schedule a Call">
      <SubHero page="schedule" setPage={setPage} tweaks={tweaks}
        title={<span>Book your <span className="serif grad-text">free consultation.</span></span>}
        lede="A 30-minute discovery call — no slide deck, no obligation. We listen to how your operation works today and tell you honestly whether we can help."
      />

      <section className="section" data-screen-label="Schedule · Form">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 60, alignItems: "start" }}>
            {/* Left: what to expect */}
            <div className="reveal">
              <h2 className="h-2" style={{ marginBottom: 24 }}>What happens on the call.</h2>
              {[
                { n: "01", t: "You describe your operation", b: "Current workflow, systems, volumes, and where it hurts. (~15 min)" },
                { n: "02", t: "We map the fit", b: "Which service lines apply, and how an engagement would be structured. (~10 min)" },
                { n: "03", t: "You get a clear next step", b: "A written summary and custom pricing proposal within 2 business days. (~5 min)" },
              ].map((s, i) => (
                <div key={s.n} style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: 18, padding: "20px 0", borderBottom: i < 2 ? "1px solid var(--c-line)" : "none" }}>
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: "var(--c-accent-grad)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 14, boxShadow: "0 8px 20px -8px rgba(16,185,129,.5)" }}>{s.n}</div>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 4 }}>{s.t}</div>
                    <div style={{ fontSize: 15, color: "var(--c-mute)", lineHeight: 1.6 }}>{s.b}</div>
                  </div>
                </div>
              ))}
              <div className="card" style={{ padding: 24, marginTop: 28, background: "linear-gradient(135deg, rgba(16,185,129,.06), rgba(20,184,166,.03))", borderColor: "rgba(16,185,129,.2)" }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <Icon name="shield" size={20} style={{ color: "var(--c-accent-2)", flexShrink: 0 }}/>
                  <p style={{ margin: 0, fontSize: 14, color: "var(--c-text-2)", lineHeight: 1.55 }}>
                    Anything you share on the call is treated as confidential — before any agreement is signed.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="reveal card" style={{ padding: 44 }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ width: 72, height: 72, borderRadius: 999, background: "var(--c-accent-grad)", color: "#fff", display: "grid", placeItems: "center", margin: "0 auto 24px", boxShadow: "0 16px 40px -12px rgba(16,185,129,.5)" }}>
                    <Icon name="check" size={32} stroke={2.4}/>
                  </div>
                  <h3 className="h-2" style={{ marginBottom: 12 }}>Request received.</h3>
                  <p style={{ fontSize: 16, color: "var(--c-mute)", lineHeight: 1.6, maxWidth: 400, margin: "0 auto" }}>
                    We'll confirm your slot{form.slot ? ` (${form.slot})` : ""} by email within one business day, with a calendar invite and a short agenda.
                  </p>
                  <button className="btn btn-outline" style={{ marginTop: 28 }} onClick={() => setSent(false)}>Book another slot</button>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                    <div>
                      <label style={labelStyle}>Your name</label>
                      <input required style={fieldStyle} value={form.name} onChange={e => set("name", e.target.value)} placeholder="Jane Smith"/>
                    </div>
                    <div>
                      <label style={labelStyle}>Work email</label>
                      <input required type="email" style={fieldStyle} value={form.email} onChange={e => set("email", e.target.value)} placeholder="jane@company.com"/>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                    <div>
                      <label style={labelStyle}>Company</label>
                      <input style={fieldStyle} value={form.company} onChange={e => set("company", e.target.value)} placeholder="Company name"/>
                    </div>
                    <div>
                      <label style={labelStyle}>What do you need help with?</label>
                      <select style={fieldStyle} value={form.service} onChange={e => set("service", e.target.value)}>
                        {["Accounting & Bookkeeping","Accounts Payable","Accounts Receivable","Payroll Processing","VAT Returns","Management Accounts","Year-End Accounts","Audit Support","Multiple / not sure yet"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <label style={labelStyle}>Preferred slot (your timezone)</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {slots.map(s => (
                        <button type="button" key={s} onClick={() => set("slot", s)} style={{
                          padding: "10px 16px", borderRadius: 999,
                          border: "1px solid " + (form.slot === s ? "transparent" : "var(--c-line)"),
                          background: form.slot === s ? "var(--c-accent-grad)" : "#fff",
                          color: form.slot === s ? "#fff" : "var(--c-text)",
                          fontSize: 14, fontWeight: 600, cursor: "pointer",
                          fontFamily: "inherit",
                          transition: "all .2s ease"
                        }}>{s}</button>
                      ))}
                    </div>
                  </div>
                  <div style={{ marginBottom: 26 }}>
                    <label style={labelStyle}>Anything we should know? (optional)</label>
                    <textarea style={{ ...fieldStyle, minHeight: 96, resize: "vertical" }} value={form.message} onChange={e => set("message", e.target.value)} placeholder="Current systems, team size, volumes, deadlines…"/>
                  </div>
                  <button className="btn btn-accent" type="submit" style={{ width: "100%", justifyContent: "center", padding: "16px 22px" }}>
                    Request consultation <Icon name="arrow" size={16} stroke={2} className="arrow"/>
                  </button>
                  <p style={{ margin: "14px 0 0", fontSize: 13, color: "var(--c-mute)", textAlign: "center" }}>
                    No obligation. We reply within one business day.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <Footer setPage={setPage}/>
    </div>
  );
};

Object.assign(window, { LegalDoc, Privacy, Terms, StatusPage, Schedule });
