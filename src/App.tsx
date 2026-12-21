import { useCallback, useEffect, useMemo, useState } from "react";
import HomeView from "./views/HomeView";
import LibraryView from "./views/LibraryView";
import QuickOverlay from "./components/QuickOverlay";
import { getDirection, translations, type Language } from "./i18n";
import { buttonGlyphs, useDeckNavigation, type ControllerLayout, type NavigationAction } from "./lib/nav";
import { checkOrbisDeskConnection, launchTitle, type BridgeStatus } from "./lib/launch";
import { titles, type DeckTitle } from "./data";

type View = "home" | "library";

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [view, setView] = useState<View>("home");
  const [quickOpen, setQuickOpen] = useState(false);
  const [layout, setLayout] = useState<ControllerLayout>("dualshock");
  const [toast, setToast] = useState("");
  const [online, setOnline] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [bridgeStatus, setBridgeStatus] = useState<BridgeStatus>({
    mode: "mock",
    connected: false,
  });
  const text = useMemo(() => translations[language], [language]);
  const glyphs = buttonGlyphs(layout);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = getDirection(language);
    document.documentElement.dataset.controllerLayout = layout;
  }, [language, layout]);

  useEffect(() => {
    let active = true;
    const refreshBridgeStatus = async () => {
      try {
        const status = await checkOrbisDeskConnection();
        if (active) setBridgeStatus(status);
      } catch {
        if (active) setBridgeStatus({ mode: "mock", connected: false });
      }
    };
    refreshBridgeStatus();
    const interval = window.setInterval(refreshBridgeStatus, 10_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const handleAction = useCallback((action: NavigationAction) => {
    if (action === "quick") setQuickOpen((open) => !open);
    if (action === "back" && quickOpen) setQuickOpen(false);
  }, [quickOpen]);
  useDeckNavigation({ onAction: handleAction });

  const handleLaunch = async (title: DeckTitle) => {
    try {
      const result = await launchTitle({
        id: title.id,
        name: title.name,
        type: title.type,
        profile: title.profile,
        storage: title.storage,
      });
      if (result.status === "launched") {
        setToast(bridgeStatus.mode === "mock" ? text.mockLaunchPreview : text.bridgeReady);
      } else {
        setToast(text.bridgeUnavailable);
      }
    } catch (error) {
      console.error("Unable to launch title through OrbisDesk bridge.", error);
      setToast(text.launchFailed);
    }
  };

  const navItems: { id: View; label: string; icon: string }[] = [
    { id: "home", label: text.home, icon: "⌂" },
    { id: "library", label: text.library, icon: "▤" },
  ];

  return (
    <div className="deck-shell" data-nav-root>
      <aside className="sidebar">
        <div className="brand-lockup" aria-label="OrbisDeck OS">
          <div className="brand-mark"><span /></div>
          <div className="brand-copy"><strong>ORBIS<span>DECK</span></strong><small>GAMING MODE</small></div>
        </div>
        <nav className="primary-nav" aria-label="Main navigation">
          <p className="nav-caption">{language === "ar" ? "القائمة" : "MENU"}</p>
          {navItems.map((item) => (
            <button
              aria-current={view === item.id ? "page" : undefined}
              className={`nav-link${view === item.id ? " is-current" : ""}`}
              data-nav-item
              key={item.id}
              onClick={() => setView(item.id)}
              type="button"
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              {item.label}
              {view === item.id && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="device-card">
            <div className="device-orbit"><span>◉</span></div>
            <div className="device-info"><strong>OrbisDesk</strong><span>{online ? text.online : text.offline}</span></div>
            <span className={`online-dot${online ? "" : " is-offline"}`} />
          </div>
          <div className="sidebar-meta"><span>ORBITAL UI</span><span>v0.1.0</span></div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div className="breadcrumb">
            <span>OrbisDeck</span><span className="breadcrumb-slash">/</span>
            <strong>{view === "home" ? text.home : text.library}</strong>
          </div>
          <div className="topbar-actions">
            <div
              className={`bridge-status${bridgeStatus.connected ? " is-connected" : ""}`}
              title={bridgeStatus.mode === "native" ? text.nativeMode : text.mockMode}
            >
              <span className="bridge-status-dot" />
              {bridgeStatus.connected
                ? text.nativeMode
                : bridgeStatus.mode === "native"
                  ? text.offline
                  : text.mockMode}
            </div>
            <div className="system-status">
              <span className={`system-status-dot${online ? "" : " is-offline"}`} />
              {online ? text.online : text.offline}
            </div>
            <button
              aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
              className="language-button"
              data-nav-item
              onClick={() => setLanguage((current) => current === "en" ? "ar" : "en")}
              type="button"
            >
              {language === "en" ? "عربي" : "EN"}
            </button>
            <button
              aria-label={text.quickSettings}
              className="top-icon-button"
              data-nav-item
              onClick={() => setQuickOpen(true)}
              type="button"
            >
              <span aria-hidden="true">☷</span>
            </button>
            <div className="avatar" aria-label="Player profile">A</div>
          </div>
        </header>

        <div className="content-scroll">
          <div className="welcome-row">
            <div>
              <p className="eyebrow">{language === "ar" ? `${text.greeting}، Alex` : `${text.greeting}, Alex`}</p>
              <h1>{view === "home" ? text.readyToPlay : text.yourLibrary}<span className="heading-period">.</span></h1>
            </div>
            <div className="welcome-stats">
              <div className="stat-block"><span>{text.installedTitles}</span><strong>05</strong></div>
              <div className="stat-divider" />
              <div className="stat-block"><span>{text.storage}</span><strong>68 <small>GB</small></strong></div>
            </div>
          </div>
          {view === "home" ? (
            <HomeView titles={titles} language={language} text={text} onLaunch={handleLaunch} />
          ) : (
            <LibraryView titles={titles} language={language} text={text} onLaunch={handleLaunch} />
          )}
        </div>
        <footer className="bottom-hints">
          <span className="controller-hint"><kbd>{glyphs.confirm}</kbd> {language === "ar" ? "تحديد" : "Select"}</span>
          <span className="controller-hint"><kbd>{glyphs.back}</kbd> {language === "ar" ? "رجوع" : "Back"}</span>
          <span className="controller-hint"><kbd>{glyphs.options}</kbd> {text.quickSettings}</span>
          <span className="hint-spacer" />
          <span className="controls-help">{text.controlsHint}</span>
        </footer>
      </main>

      {quickOpen && (
        <QuickOverlay
          language={language}
          text={text}
          layout={layout}
          online={online}
          bluetooth={bluetooth}
          onClose={() => setQuickOpen(false)}
          onToggleOnline={() => setOnline((current) => !current)}
          onToggleBluetooth={() => setBluetooth((current) => !current)}
          onToggleLayout={() => setLayout((current) => current === "dualshock" ? "xbox" : "dualshock")}
        />
      )}
      {toast && <div className="toast-message" role="status">{toast}</div>}
    </div>
  );
}
