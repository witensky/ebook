// Petit parseur de User-Agent, volontairement simple et sans dépendance,
// suffisant pour filtrer "mobile / tablette / ordinateur" + navigateur + OS.

export type DeviceInfo = {
  deviceType: "Mobile" | "Tablette" | "Ordinateur" | "Inconnu";
  os: string;
  browser: string;
  raw: string;
};

export function parseUserAgent(ua: string | null | undefined): DeviceInfo {
  const s = ua || "";

  if (!s) {
    return { deviceType: "Inconnu", os: "Inconnu", browser: "Inconnu", raw: "" };
  }

  // Type d'appareil
  let deviceType: DeviceInfo["deviceType"] = "Ordinateur";
  if (/iPad|Tablet(?!.*Mobile)/i.test(s)) {
    deviceType = "Tablette";
  } else if (/Mobi|iPhone|Android.*Mobile|Windows Phone/i.test(s)) {
    deviceType = "Mobile";
  }

  // OS
  let os = "Inconnu";
  if (/Windows NT 10/i.test(s)) os = "Windows 10/11";
  else if (/Windows NT/i.test(s)) os = "Windows";
  else if (/iPhone|iPad|iPod/i.test(s)) os = "iOS";
  else if (/Mac OS X/i.test(s)) os = "macOS";
  else if (/Android/i.test(s)) os = "Android";
  else if (/Linux/i.test(s)) os = "Linux";

  // Navigateur
  let browser = "Inconnu";
  if (/Edg\//i.test(s)) browser = "Edge";
  else if (/OPR\/|Opera/i.test(s)) browser = "Opera";
  else if (/Chrome\//i.test(s) && !/Chromium/i.test(s)) browser = "Chrome";
  else if (/CriOS/i.test(s)) browser = "Chrome (iOS)";
  else if (/FxiOS/i.test(s)) browser = "Firefox (iOS)";
  else if (/Firefox\//i.test(s)) browser = "Firefox";
  else if (/Safari\//i.test(s) && /Version\//i.test(s)) browser = "Safari";

  return { deviceType, os, browser, raw: s };
}
