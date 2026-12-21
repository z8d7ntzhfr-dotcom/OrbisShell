import { useEffect, useRef } from "react";
import type { ControllerLayout } from "../lib/nav";
import type { Language, Translation } from "../i18n";

interface QuickOverlayProps {
  language: Language;
  text: Translation;
  layout: ControllerLayout;
  online: boolean;
  bluetooth: boolean;
  onClose: () => void;
  onToggleOnline: () => void;
  onToggleBluetooth: () => void;
  onToggleLayout: () => void;
}

export default function QuickOverlay({
  language,
  text,
  layout,
  online,
  bluetooth,
  onClose,
  onToggleOnline,
  onToggleBluetooth,
  onToggleLayout,
}: QuickOverlayProps) {
  const overlayRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => {
      overlayRef.current?.querySelector<HTMLElement>("[data-nav-item]")?.focus();
    });
    return () => {
      cancelAnimationFrame(frame);
      previousFocus?.focus();
    };
  }, []);

  return (
    <div className="overlay-backdrop" onMouseDown={onClose}>
      <aside
        aria-label={text.quickSettings}
        aria-modal="true"
        className="quick-overlay"
        dir={language === "ar" ? "rtl" : "ltr"}
        ref={overlayRef}
        onMouseDown={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="overlay-heading">
          <div>
            <p className="eyebrow">{text.quickAccess}</p>
            <h2>{text.quickSettings}</h2>
          </div>
          <button aria-label={text.close} className="icon-button" data-nav-item onClick={onClose} type="button">
            ×
          </button>
        </div>
        <button className="quick-status" data-nav-item onClick={onToggleOnline} type="button">
          <div className="quick-status-icon">◉</div>
          <div><strong>{text.wiFi}</strong><span>{online ? text.connected : text.disconnected}</span></div>
          <span className={`toggle-switch${online ? " is-on" : ""}`} aria-hidden="true"><i /></span>
        </button>
        <button className="quick-status" data-nav-item onClick={onToggleBluetooth} type="button">
          <div className="quick-status-icon">ᛒ</div>
          <div><strong>{text.bluetooth}</strong><span>{bluetooth ? text.connectedDevices : text.off}</span></div>
          <span className={`toggle-switch${bluetooth ? " is-on" : ""}`} aria-hidden="true"><i /></span>
        </button>
        <div className="overlay-divider" />
        <p className="overlay-label">{text.controllerLayout}</p>
        <button className="layout-picker" data-nav-item onClick={onToggleLayout} type="button">
          <span className={`layout-symbol ${layout}`}>{layout === "dualshock" ? "✕  ○  △  □" : "A  B  Y  X"}</span>
          <span>{layout === "dualshock" ? text.dualshock : text.xbox}</span>
          <span className="layout-change">{language === "ar" ? "تغيير" : "Change"} ↗</span>
        </button>
        <div className="overlay-footer">
          <span className="key-hint"><kbd>Esc</kbd> {text.close}</span>
          <span className="overlay-battery"><span>▰</span> 82%</span>
        </div>
      </aside>
    </div>
  );
}
