/* Main app - routing + tweaks */

const App = () => {
  const [tweaks, setTweak] = useTweaks(window.__TWEAK_DEFAULTS);

  const page = tweaks.page || "home";

  React.useEffect(() => {
    document.documentElement.dataset.accent = tweaks.accent || "emerald";
  }, [tweaks.accent]);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const setPage = (p) => setTweak("page", p);

  return (
    <>
      {page === "home" && <Home setPage={setPage} tweaks={tweaks}/>}
      {page === "about" && <About setPage={setPage} tweaks={tweaks}/>}
      {page === "services" && <Services setPage={setPage} tweaks={tweaks}/>}
      {page === "assurance" && <Assurance setPage={setPage} tweaks={tweaks}/>}
      {page === "careers" && <Careers setPage={setPage} tweaks={tweaks}/>}
      {page === "workingmodel" && <WorkingModel setPage={setPage} tweaks={tweaks}/>}
      {page === "onboarding" && <Onboarding setPage={setPage} tweaks={tweaks}/>}
      {page === "sops" && <SOPs setPage={setPage} tweaks={tweaks}/>}
      {page === "security" && <Security setPage={setPage} tweaks={tweaks}/>}
      {page === "faq" && <FAQPage setPage={setPage} tweaks={tweaks}/>}
      {page === "newsletter" && <Newsletter setPage={setPage} tweaks={tweaks}/>}
      {page === "privacy" && <Privacy setPage={setPage} tweaks={tweaks}/>}
      {page === "terms" && <Terms setPage={setPage} tweaks={tweaks}/>}
      {page === "status" && <StatusPage setPage={setPage} tweaks={tweaks}/>}
      {page === "schedule" && <Schedule setPage={setPage} tweaks={tweaks}/>}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Navigate">
          <TweakSelect
            label="Page"
            value={page}
            onChange={(v) => setTweak("page", v)}
            options={[
              { value: "home", label: "Home" },
              { value: "about", label: "About" },
              { value: "services", label: "Services" },
              { value: "assurance", label: "Assurance" },
              { value: "careers", label: "Careers" },
              { value: "workingmodel", label: "Working Model" },
              { value: "onboarding", label: "Onboarding Guide" },
              { value: "sops", label: "Process SOPs" },
              { value: "security", label: "Security Overview" },
              { value: "faq", label: "FAQ" },
              { value: "newsletter", label: "Newsletter" },
              { value: "schedule", label: "Schedule a Call" },
              { value: "privacy", label: "Privacy Policy" },
              { value: "terms", label: "Terms of Service" },
              { value: "status", label: "Status" },
            ]}
          />
        </TweakSection>
        <TweakSection label="Theme">
          <TweakSelect
            label="Accent"
            value={tweaks.accent}
            onChange={(v) => setTweak("accent", v)}
            options={[
              { value: "emerald", label: "Emerald · Teal" },
              { value: "teal", label: "Teal · Cyan" },
              { value: "navy", label: "Navy · Emerald" },
              { value: "duotone", label: "Tri-tone gradient" },
            ]}
          />
        </TweakSection>
        <TweakSection label="Visual texture">
          <TweakToggle
            label="Floating blobs"
            value={tweaks.showBlobs}
            onChange={(v) => setTweak("showBlobs", v)}
          />
          <TweakToggle
            label="Subtle grain"
            value={tweaks.showGrain}
            onChange={(v) => setTweak("showGrain", v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
