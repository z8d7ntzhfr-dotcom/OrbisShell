export type Language = "en" | "ar";

export interface Translation {
  home: string;
  library: string;
  settings: string;
  search: string;
  greeting: string;
  featured: string;
  continuePlaying: string;
  yourLibrary: string;
  all: string;
  games: string;
  apps: string;
  playNow: string;
  launch: string;
  lastPlayed: string;
  hoursPlayed: string;
  storage: string;
  internal: string;
  usbDrive: string;
  installed: string;
  quickAccess: string;
  quickSettings: string;
  wiFi: string;
  bluetooth: string;
  controllerLayout: string;
  dualshock: string;
  xbox: string;
  close: string;
  noResults: string;
  bridgeUnavailable: string;
  bridgeReady: string;
  launchFailed: string;
  installedTitles: string;
  freeStorage: string;
  online: string;
  offline: string;
  connected: string;
  disconnected: string;
  connectedDevices: string;
  off: string;
  searchPlaceholder: string;
  app: string;
  readyToPlay: string;
  controlsHint: string;
  mockMode: string;
  nativeMode: string;
  mockLaunchPreview: string;
}

export const translations: Record<Language, Translation> = {
  en: {
    home: "Home",
    library: "Library",
    settings: "Settings",
    search: "Search",
    greeting: "Good evening",
    featured: "Featured",
    continuePlaying: "Jump back in",
    yourLibrary: "Your library",
    all: "All",
    games: "Games",
    apps: "Apps",
    playNow: "Play now",
    launch: "Launch",
    lastPlayed: "Last played",
    hoursPlayed: "hours played",
    storage: "Storage",
    internal: "Internal",
    usbDrive: "USB drive",
    installed: "Installed",
    quickAccess: "Quick access",
    quickSettings: "Quick settings",
    wiFi: "Wi-Fi",
    bluetooth: "Bluetooth",
    controllerLayout: "Controller layout",
    dualshock: "DualShock",
    xbox: "Xbox",
    close: "Close",
    noResults: "Nothing here yet",
    bridgeUnavailable: "OrbisDesk launch bridge is not connected yet.",
    bridgeReady: "Launch request sent to OrbisDesk.",
    launchFailed: "OrbisDesk could not launch this title.",
    installedTitles: "Installed titles",
    freeStorage: "free",
    online: "Online",
    offline: "Offline",
    connected: "Connected",
    disconnected: "Disconnected",
    connectedDevices: "2 devices connected",
    off: "Off",
    searchPlaceholder: "Search your library",
    app: "App",
    readyToPlay: "Ready when you are",
    controlsHint: "Navigate with arrows · Enter to select · Q for quick settings",
    mockMode: "Mock mode",
    nativeMode: "OrbisDesk connected",
    mockLaunchPreview: "Preview launch completed in mock mode.",
  },
  ar: {
    home: "الرئيسية",
    library: "المكتبة",
    settings: "الإعدادات",
    search: "بحث",
    greeting: "مساء الخير",
    featured: "المميز",
    continuePlaying: "تابع اللعب",
    yourLibrary: "مكتبتك",
    all: "الكل",
    games: "الألعاب",
    apps: "التطبيقات",
    playNow: "العب الآن",
    launch: "تشغيل",
    lastPlayed: "آخر تشغيل",
    hoursPlayed: "ساعات لعب",
    storage: "التخزين",
    internal: "داخلي",
    usbDrive: "قرص USB",
    installed: "مثبّت",
    quickAccess: "وصول سريع",
    quickSettings: "الإعدادات السريعة",
    wiFi: "واي فاي",
    bluetooth: "بلوتوث",
    controllerLayout: "تخطيط الأزرار",
    dualshock: "DualShock",
    xbox: "Xbox",
    close: "إغلاق",
    noResults: "لا توجد عناصر هنا بعد",
    bridgeUnavailable: "جسر تشغيل OrbisDesk غير متصل حالياً.",
    bridgeReady: "تم إرسال طلب التشغيل إلى OrbisDesk.",
    launchFailed: "تعذّر على OrbisDesk تشغيل هذا العنوان.",
    installedTitles: "العناوين المثبّتة",
    freeStorage: "متاح",
    online: "متصل",
    offline: "غير متصل",
    connected: "متصل",
    disconnected: "غير متصل",
    connectedDevices: "جهازان متصلان",
    off: "متوقف",
    searchPlaceholder: "ابحث في مكتبتك",
    app: "تطبيق",
    readyToPlay: "جاهز عندما تكون مستعداً",
    controlsHint: "تنقّل بالأسهم · Enter للاختيار · Q للإعدادات السريعة",
    mockMode: "وضع المعاينة",
    nativeMode: "متصل بـ OrbisDesk",
    mockLaunchPreview: "تمت معاينة طلب التشغيل في وضع المحاكاة.",
  },
};

export function getDirection(language: Language): "ltr" | "rtl" {
  return language === "ar" ? "rtl" : "ltr";
}
