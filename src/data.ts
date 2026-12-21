import type { LaunchProfile, StorageLocation } from "./lib/launch";

export interface DeckTitle {
  id: string;
  name: string;
  type: "game" | "app";
  category: string;
  lastPlayed?: string;
  hoursPlayed?: number;
  storage: StorageLocation;
  cover: string;
  initials: string;
  profile: LaunchProfile;
}

export const titles: DeckTitle[] = [
  {
    id: "horizon",
    name: "Horizon Zero Dawn",
    type: "game",
    category: "Action · Adventure",
    lastPlayed: "Today",
    hoursPlayed: 42,
    storage: "internal",
    cover: "cover-horizon",
    initials: "HZD",
    profile: {
      executablePath: "C:\\Games\\Horizon\\HorizonZeroDawn.exe",
      graphicsBackend: "DXVK",
      windowsVersion: "Windows 10",
    },
  },
  {
    id: "stardew",
    name: "Stardew Valley",
    type: "game",
    category: "Indie · Simulation",
    lastPlayed: "Yesterday",
    hoursPlayed: 128,
    storage: "internal",
    cover: "cover-stardew",
    initials: "SV",
    profile: {
      executablePath: "D:\\Games\\StardewValley\\Stardew Valley.exe",
      graphicsBackend: "OpenGL",
      windowsVersion: "Windows 10",
    },
  },
  {
    id: "control",
    name: "Control",
    type: "game",
    category: "Action · Sci-fi",
    lastPlayed: "Jun 12",
    hoursPlayed: 18,
    storage: "usb",
    cover: "cover-control",
    initials: "C",
    profile: {
      executablePath: "E:\\OrbisGames\\Control\\Control.exe",
      graphicsBackend: "WineD3D",
      windowsVersion: "Windows 10",
    },
  },
  {
    id: "steam",
    name: "Steam",
    type: "app",
    category: "Game launcher",
    storage: "internal",
    cover: "cover-steam",
    initials: "S",
    profile: {
      executablePath: "C:\\Program Files (x86)\\Steam\\steam.exe",
      graphicsBackend: "DXVK",
      windowsVersion: "Windows 10",
    },
  },
  {
    id: "desktop",
    name: "Desktop",
    type: "app",
    category: "System",
    storage: "internal",
    cover: "cover-desktop",
    initials: "▦",
    profile: {
      executablePath: "C:\\Windows\\explorer.exe",
      graphicsBackend: "OpenGL",
      windowsVersion: "Windows 10",
    },
  },
];
