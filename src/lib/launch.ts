export type GraphicsBackend = "DXVK" | "WineD3D" | "OpenGL";
export type WindowsVersion =
  | "Windows 7"
  | "Windows 8.1"
  | "Windows 10"
  | "Windows 11";
export type StorageLocation = "internal" | "usb";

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
  profile: LaunchProfile;
  storage: StorageLocation;
}

export type LaunchResult =
  | { status: "launched" }
  | { status: "unavailable"; message: string };

export interface OrbisDeskBridge {
  launch: (request: LaunchRequest) => Promise<void>;
}

declare global {
  interface Window {
    orbisDesk?: OrbisDeskBridge;
  }
}

export async function launchTitle(request: LaunchRequest): Promise<LaunchResult> {
  if (!window.orbisDesk) {
    return {
      status: "unavailable",
      message: "OrbisDesk launch bridge is not connected yet.",
    };
  }

  await window.orbisDesk.launch(request);
  return { status: "launched" };
}
