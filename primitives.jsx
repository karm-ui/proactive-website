/* Primitives: icons, reveal observer, counters, dashboards */

const Icon = ({ name, size = 20, stroke = 1.6, className = "", style = {} }) => {
  const props = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor",
    strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round",
    className, style
  };
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="M5 12l5 5 9-11" />,
    spark: <path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M5.6 18.4l4.2-4.2M14.2 9.8l4.2-4.2" />,
    book: <><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2V5z"/><path d="M8 7h6M8 11h6M8 15h4"/></>,
    cash: <><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></>,
    receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6M9 16h4"/></>,
    payroll: <><circle cx="9" cy="8" r="3"/><path d="M3 21v-1a6 6 0 0 1 12 0v1"/><path d="M16 11l2 2 4-4"/></>,
    tax: <><path d="M4 4h16v6a8 8 0 0 1-8 8 8 8 0 0 1-8-8V4z"/><path d="M9 10l6 4M15 10l-6 4"/></>,
    chart: <><path d="M3 21h18"/><path d="M6 17V9M11 17V5M16 17v-6M21 17v-3"/></>,
    support: <><path d="M3 12a9 9 0 0 1 18 0v3a3 3 0 0 1-3 3h-1v-7h4M3 15v-3"/><path d="M3 15a3 3 0 0 0 3 3h1v-7H6a3 3 0 0 0-3 3z"/></>,
    shield: <><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    layers: <><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5M3 17l9 5 9-5"/></>,
    process: <><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><circle cx="6" cy="18" r="2"/><path d="M8 6h8M18 8v8M16 18H8M6 16V8"/></>,
    headset: <><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M3 14a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2zM21 14a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z"/><path d="M19 16v1a3 3 0 0 1-3 3h-2"/></>,
    cube: <><path d="M12 3l9 5v8l-9 5-9-5V8l9-5z"/><path d="M3 8l9 5 9-5M12 13v9"/></>,
    flow: <><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 5h10M5 7v10M19 7v10M7 19h10"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
    lock: <><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
    arrowUR: <path d="M7 17L17 7M9 7h8v8"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    minus: <path d="M5 12h14"/>,
    chevR: <path d="M9 6l6 6-6 6"/>,
    chevL: <path d="M15 6l-6 6 6 6"/>,
    chevD: <path d="M6 9l6 6 6-6"/>,
    sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"/></>,
    handshake: <><path d="M11 17l-3 3-2-2 3-3"/><path d="M13 5l2-1 5 5-2 2-3-1"/><path d="M3 12l5-5 4 3-1 2 6 6"/></>,
    sliders: <><path d="M4 6h6M14 6h6M4 12h2M10 12h10M4 18h10M18 18h2"/><circle cx="12" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/></>,
    quote: <path d="M7 6h4v6H5V8a2 2 0 0 1 2-2zm10 0h-4v6h6V8a2 2 0 0 0-2-2z"/>,
    star: <path d="M12 3l2.7 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.3 6.5 20.2l1.1-6.2L3 9.6l6.3-.9L12 3z"/>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    refresh: <><path d="M21 12a9 9 0 0 1-15.5 6.3M3 12a9 9 0 0 1 15.5-6.3"/><path d="M21 4v5h-5M3 20v-5h5"/></>,
    expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.28a2 2 0 0 1 2.11-.45c.9.35 1.84.59 2.8.72A2 2 0 0 1 22 16.92z"/>,
    pin: <><path d="M12 22s8-7.58 8-13a8 8 0 0 0-16 0c0 5.42 8 13 8 13z"/><circle cx="12" cy="9" r="2.5"/></>,
    server: <><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/></>,
    grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
    workflow: <><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M9 6h6M6 9v3a3 3 0 0 0 3 3h0M18 9v3a3 3 0 0 1-3 3h0"/></>,
  };
  return <svg {...props}>{paths[name] || null}</svg>;
};

/* ===== Reveal-on-scroll ===== */
const useReveal = () => {
  React.useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
    return () => io.disconnect();
  });
};

/* ===== Animated counter ===== */
const Counter = ({ to, suffix = "", duration = 1400, prefix = "" }) => {
  const [val, setVal] = React.useState(0);
  const ref = React.useRef(null);
  const started = React.useRef(false);
  React.useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(Math.round(to * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{prefix}{val.toLocaleString()}{suffix}</span>;
};

/* ===== Dashboard mock (hero visual) ===== */
const DashboardMock = () => {
  return (
    <div style={{
      position: "relative",
      background: "linear-gradient(180deg, rgba(255,255,255,.96), rgba(255,255,255,.92))",
      borderRadius: 22,
      border: "1px solid rgba(255,255,255,.15)",
      boxShadow: "0 30px 80px -20px rgba(2,8,23,.55), 0 10px 30px -10px rgba(2,8,23,.35), inset 0 1px 0 rgba(255,255,255,.6)",
      padding: 18,
      overflow: "hidden",
      color: "#0f172a"
    }}>
      {/* top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "linear-gradient(135deg,#10B981,#14B8A6)" }} />
          <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: "-0.01em" }}>Operations dashboard</div>
          <span style={{
            fontSize: 10, fontWeight: 600, padding: "3px 8px",
            borderRadius: 999, background: "rgba(16,185,129,.1)", color: "#059669"
          }}>LIVE</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {[1,2,3].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: 3, background: "#cbd5e1" }} />)}
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 14 }}>
        {[
          { l: "AP processed", v: "$284,920", d: "+12.4%", c: "#059669" },
          { l: "Invoices sent", v: "1,284", d: "+8.1%", c: "#0d9488" },
          { l: "Closing days", v: "3.2d", d: "−1.8d", c: "#1E3A8A" },
        ].map((k,i) => (
          <div key={i} style={{
            background: "#F8FAFC", border: "1px solid #e2e8f0", borderRadius: 12,
            padding: "10px 12px"
          }}>
            <div style={{ fontSize: 10, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{k.l}</div>
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em", marginTop: 2 }}>{k.v}</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: k.c, marginTop: 2 }}>{k.d}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{
        background: "linear-gradient(180deg, #fff, #f8fafc)",
        border: "1px solid #e2e8f0",
        borderRadius: 14, padding: 14, marginBottom: 12,
        position: "relative", overflow: "hidden"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#475569" }}>Cash flow · 12 weeks</div>
          <div style={{ display: "flex", gap: 10, fontSize: 10, color: "#64748b" }}>
            <span><i style={{display:"inline-block",width:8,height:8,borderRadius:2,background:"#10B981",marginRight:5}}/>Inflow</span>
            <span><i style={{display:"inline-block",width:8,height:8,borderRadius:2,background:"#1E3A8A",marginRight:5}}/>Outflow</span>
          </div>
        </div>
        <svg viewBox="0 0 360 120" style={{ width: "100%", height: 120 }}>
          <defs>
            <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.35"/>
              <stop offset="100%" stopColor="#10B981" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="gb" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.25"/>
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0"/>
            </linearGradient>
          </defs>
          {/* grid */}
          {[0,30,60,90,120].map(y => <line key={y} x1="0" x2="360" y1={y} y2={y} stroke="#e2e8f0" strokeWidth="0.5"/>)}
          {/* inflow */}
          <path d="M0,80 C30,60 60,72 90,50 C120,30 150,55 180,38 C210,22 240,40 270,28 C300,18 330,30 360,22 L360,120 L0,120 Z" fill="url(#ga)"/>
          <path d="M0,80 C30,60 60,72 90,50 C120,30 150,55 180,38 C210,22 240,40 270,28 C300,18 330,30 360,22" fill="none" stroke="#10B981" strokeWidth="2"/>
          {/* outflow */}
          <path d="M0,95 C30,90 60,85 90,80 C120,72 150,82 180,70 C210,60 240,72 270,60 C300,52 330,60 360,55 L360,120 L0,120 Z" fill="url(#gb)"/>
          <path d="M0,95 C30,90 60,85 90,80 C120,72 150,82 180,70 C210,60 240,72 270,60 C300,52 330,60 360,55" fill="none" stroke="#1E3A8A" strokeWidth="1.5" strokeDasharray="3 3"/>
          {/* dot marker */}
          <circle cx="270" cy="28" r="4" fill="#10B981" stroke="#fff" strokeWidth="2"/>
        </svg>
      </div>

      {/* Workflow row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 10 }}>
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#475569", marginBottom: 8 }}>Today's pipeline</div>
          {[
            { t: "Bank reconciliation · Wells Fargo", s: "Done", c: "#10B981" },
            { t: "Vendor batch · 24 invoices", s: "Review", c: "#0d9488" },
            { t: "Payroll cycle · Nov", s: "Queued", c: "#94a3b8" },
          ].map((r,i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "7px 0",
              borderBottom: i < 2 ? "1px solid #f1f5f9" : "none"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: r.c }} />
                <div style={{ fontSize: 11, fontWeight: 500 }}>{r.t}</div>
              </div>
              <div style={{ fontSize: 10, fontWeight: 600, color: r.c }}>{r.s}</div>
            </div>
          ))}
        </div>
        <div style={{
          background: "linear-gradient(135deg,#0F172A,#1E3A8A)",
          borderRadius: 12, padding: 12, color: "#fff",
          position: "relative", overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: "rgba(16,185,129,.35)", filter: "blur(20px)" }}/>
          <div style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,.6)", letterSpacing: "0.08em", textTransform: "uppercase" }}>SLA on-time</div>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", marginTop: 4 }}>99.4%</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,.7)", marginTop: 2 }}>Last 90 days</div>
          <div style={{ marginTop: 10, display: "flex", gap: 3 }}>
            {Array.from({length: 14}).map((_,i) => (
              <div key={i} style={{
                width: 4, height: 22 - (i%3)*4, borderRadius: 1,
                background: i > 9 ? "#10B981" : "rgba(255,255,255,.45)"
              }}/>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* Floating mini-card (decorative) */
const FloatingCard = ({ children, style }) => (
  <div className="card floating-card" style={{
    position: "absolute",
    background: "rgba(255,255,255,.96)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,.6)",
    boxShadow: "0 20px 50px -15px rgba(2,8,23,.4)",
    borderRadius: 14,
    padding: "12px 14px",
    ...style
  }}>
    {children}
  </div>
);

Object.assign(window, { Icon, useReveal, Counter, DashboardMock, FloatingCard });
