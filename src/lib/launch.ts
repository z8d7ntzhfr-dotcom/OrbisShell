export type GraphicsBackend = "DXVK" | "WineD3D" | "OpenGL";
export type WindowsVersion =
  | "Windows 7"
  | "Windows 8.1"
  | "Windows 10"
  | "Windows 11";
export type StorageLocation = "internal" | "usb";
export type BridgeMode = "mock" | "native";

export interface LaunchProfile {
  executablePath: string;
  graphicsBackend: GraphicsBackend;
  windowsVersion: WindowsVersion;
  arguments?: string[];
  environment?: Record<string, string>;
}

export interface LaunchRequest {
  id: string;
  name: string;
  type?: "game" | "app";
  profile: LaunchProfile;
  storage: StorageLocation;
}

export type LaunchResult =
  | { status: "launched" }
  | { status: "stopped" }
  | { status: "unavailable"; message: string };

export interface BridgeStatus {
  mode: BridgeMode;
  connected: boolean;
  message?: string;
}

export interface OrbisDeskBridgeContract {
  launch?: (request: LaunchRequest) => Promise<void>;
  launchTitle?: (request: LaunchRequest) => Promise<void>;
  stop?: (id?: string) => Promise<void>;
  listTitles?: () => Promise<LaunchRequest[]>;
  checkConnection?: () => Promise<boolean>;
}

declare global {
  interface Window {
    orbisDesk?: OrbisDeskBridgeContract;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }

  interface ImportMetaEnv {
    readonly VITE_ORBISDESK_URL?: string;
  }
}

export class OrbisDeskBridge {
  constructor(private readonly baseUrl?: string) {}

  get mode(): BridgeMode {
    if (typeof window !== "undefined" && window.orbisDesk) return "native";
    if (this.baseUrl) return "native";
    return "mock";
  }

  async checkConnection(): Promise<BridgeStatus> {
    if (typeof window !== "undefined" && window.orbisDesk) {
      const native = window.orbisDesk;
      try {
        if (native.checkConnection) {
          const connected = await native.checkConnection();
          return { mode: "native", connected };
        }
        return {
          mode: "native",
          connected: Boolean(native.launch || native.launchTitle),
        };
      } catch {
        return { mode: "native", connected: false };
      }
    }

    if (!this.baseUrl) {
      return { mode: "mock", connected: false, message: "Mock preview mode" };
    }

    try {
      const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/api/status`, {
        headers: { Accept: "application/json" },
      });
      return { mode: "native", connected: response.ok };
    } catch {
      return { mode: "native", connected: false };
    }
  }

  async launch(request: LaunchRequest): Promise<LaunchResult> {
    if (typeof window !== "undefined" && window.orbisDesk) {
      const native = window.orbisDesk;
      const launcher = native.launch ?? native.launchTitle;
      if (!launcher) return this.unavailable();
      await launcher(request);
      return { status: "launched" };
    }

    if (this.baseUrl) {
      const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/api/launch`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(request),
      });
      if (!response.ok) throw new Error(`OrbisDesk launch failed (${response.status})`);
      return { status: "launched" };
    }

    return { status: "launched" };
  }

  async stop(id?: string): Promise<LaunchResult> {
    if (typeof window !== "undefined" && window.orbisDesk) {
      if (window.orbisDesk.stop) {
        await window.orbisDesk.stop(id);
        return { status: "stopped" };
      }
      if (!this.baseUrl) return this.unavailable();
    }

    if (this.baseUrl) {
      const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/api/stop`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!response.ok) throw new Error(`OrbisDesk stop failed (${response.status})`);
      return { status: "stopped" };
    }

    return { status: "stopped" };
  }

  async listTitles(): Promise<LaunchRequest[]> {
    if (typeof window !== "undefined" && window.orbisDesk?.listTitles) {
      return window.orbisDesk.listTitles();
    }

    if (this.baseUrl) {
      const response = await fetch(`${this.baseUrl.replace(/\/$/, "")}/api/titles`, {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`OrbisDesk list failed (${response.status})`);
      return response.json();
    }

    return [];
  }

  async listGames(): Promise<LaunchRequest[]> {
    return (await this.listTitles()).filter((title) => title.type === "game");
  }

  async listApps(): Promise<LaunchRequest[]> {
    return (await this.listTitles()).filter((title) => title.type === "app");
  }

  private unavailable(): LaunchResult {
    return {
      status: "unavailable",
      message: "OrbisDesk bridge is not connected.",
    };
  }
}

const orbisDeskUrl =
  typeof import.meta !== "undefined" ? import.meta.env?.VITE_ORBISDESK_URL : undefined;
export const orbisDeskBridge = new OrbisDeskBridge(orbisDeskUrl);

export function launchTitle(request: LaunchRequest): Promise<LaunchResult> {
  return orbisDeskBridge.launch(request);
}

export function launchGame(request: LaunchRequest): Promise<LaunchResult> {
  return orbisDeskBridge.launch({ ...request, type: "game" });
}

export function launchApp(request: LaunchRequest): Promise<LaunchResult> {
  return orbisDeskBridge.launch({ ...request, type: "app" });
}

export function stopTitle(id?: string): Promise<LaunchResult> {
  return orbisDeskBridge.stop(id);
}

export function listTitles(): Promise<LaunchRequest[]> {
  return orbisDeskBridge.listTitles();
}

export function listGames(): Promise<LaunchRequest[]> {
  return orbisDeskBridge.listGames();
}

export function listApps(): Promise<LaunchRequest[]> {
  return orbisDeskBridge.listApps();
}

export function checkOrbisDeskConnection(): Promise<BridgeStatus> {
  return orbisDeskBridge.checkConnection();
}
