// Ilovani telefonga o'rnatish (PWA): platforma aniqlash, o'rnatish tayyorligi va banner qoidalari.
// Asl hodisalar (beforeinstallprompt, appinstalled) sahifa ochilishi bilan, React'dan OLDIN ushlanadi (main.tsx).
import { useEffect, useState } from 'react';
import { track } from './track';

export type Platform = 'android' | 'ios' | 'desktop';
export type InAppKind = 'telegram' | 'instagram' | 'facebook' | 'other';
export type InstallMode = 'installed' | 'in-app' | 'prompt' | 'android-manual' | 'ios-safari' | 'ios-other' | 'desktop-prompt' | 'desktop-qr';

export function detectPlatform(ua: string, maxTouchPoints = 0, navPlatform = ''): Platform {
  if (/iPhone|iPad|iPod/i.test(ua) || (navPlatform === 'MacIntel' && maxTouchPoints > 1)) return 'ios'; // iPadOS Mac kabi ko'rinadi
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

/** Ilova ichidagi brauzer (Telegram, Instagram, Facebook va h.k.): u yerda "Bosh ekranga qo'shish" ishlamaydi — tashqi brauzerda ochish kerak. */
export function inAppBrowser(ua: string, platform: Platform, inTelegram = false): InAppKind | null {
  if (inTelegram || /Telegram/i.test(ua)) return 'telegram';
  if (/Instagram/i.test(ua)) return 'instagram';
  if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return 'facebook';
  if (/Line\/|MicroMessenger|TikTok|musical_ly|Bytedance|; wv\)/i.test(ua)) return 'other'; // Android WebView ham shu
  if (platform === 'ios' && !/Safari|CriOS|FxiOS|EdgiOS/i.test(ua)) return 'other'; // iOS WKWebView: "Safari" belgisi yo'q
  return null;
}

export type IosBrowser = 'safari' | 'chrome' | 'firefox' | 'edge' | 'other';
export function iosBrowser(ua: string): IosBrowser {
  if (/CriOS/i.test(ua)) return 'chrome';
  if (/FxiOS/i.test(ua)) return 'firefox';
  if (/EdgiOS/i.test(ua)) return 'edge';
  return /Safari/i.test(ua) ? 'safari' : 'other';
}

export interface InstallEnv { platform: Platform; standalone: boolean; inApp: InAppKind | null; hasPrompt: boolean; ios?: IosBrowser }
/** Foydalanuvchiga qaysi ko'rsatma kerak. */
export function installMode(e: InstallEnv): InstallMode {
  if (e.standalone) return 'installed';
  if (e.inApp) return 'in-app';
  if (e.platform === 'android') return e.hasPrompt ? 'prompt' : 'android-manual';
  if (e.platform === 'ios') return e.ios === 'safari' ? 'ios-safari' : 'ios-other';
  return e.hasPrompt ? 'desktop-prompt' : 'desktop-qr';
}

export const BANNER_MIN_VISITS = 1;
export const BANNER_SNOOZE_MS = 7 * 86_400_000;
/** Bosh sahifadagi «Ilovani o'rnating» tasmasi: faqat telefonda, birinchi kirishdan boshlab, o'rnatilmagan bo'lsa, rad etilgandan 7 kun keyin. */
export function shouldShowBanner(s: { platform: Platform; standalone: boolean; installed: boolean; visits: number; dismissedAt: number; now: number }): boolean {
  if (s.platform === 'desktop' || s.standalone || s.installed) return false;
  if (s.visits < BANNER_MIN_VISITS) return false;
  return !(s.dismissedAt && s.now - s.dismissedAt < BANNER_SNOOZE_MS);
}

// ---------------- Brauzer holati ----------------
interface PromptEvent extends Event { prompt(): Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }
const K = { visits: 'sz.install.visits', day: 'sz.install.day', dismissed: 'sz.install.dismissed', done: 'sz.install.done', launch: 'sz.install.launch' };
const get = (k: string): string | null => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string): void => { try { localStorage.setItem(k, v); } catch { /* xotira yo'q */ } };

let deferred: PromptEvent | null = null;
let installedNow = false; // «O'rnatildi» kartochkasi faqat shu ochilishda o'rnatilganda ko'rinadi (eski belgi o'chirilgan ilovani «o'rnatilgan» ko'rsatmasin)
export const justInstalledNow = (): boolean => installedNow;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((f) => f());

export const isStandalone = (): boolean => {
  try { return window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true || new URLSearchParams(location.search).get('source') === 'pwa'; } catch { return false; }
};
export const isInstalledMarked = (): boolean => get(K.done) === '1';
export const hasInstallPrompt = (): boolean => !!deferred;

/** Brauzer hodisalarini React'dan oldin ushlaydi va kirishlarni sanaydi (kuniga bir marta). */
export function initInstall(): void {
  if (typeof window === 'undefined') return;
  // Brauzer o'rnatish taklifini faqat ilova o'rnatilMAGAN bo'lsa beradi: eski «o'rnatildi» belgisi (ilova o'chirilgan) bekor qilinadi
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e as PromptEvent; installedNow = false; try { localStorage.removeItem(K.done); } catch { /* xotira yo'q */ } notify(); });
  window.addEventListener('appinstalled', () => { deferred = null; installedNow = true; set(K.done, '1'); track('install_done'); notify(); });
  try {
    const today = new Date().toDateString();
    if (get(K.day) !== today) { set(K.day, today); set(K.visits, String((Number(get(K.visits)) || 0) + 1)); }
    // O'rnatilgan ilovadan ochilish — sessiyada bir marta
    if (isStandalone() && sessionStorage.getItem(K.launch) !== '1') { sessionStorage.setItem(K.launch, '1'); set(K.done, '1'); track('app_launch'); }
  } catch { /* o'lchov ixtiyoriy */ }
}

/** Brauzerning o'rnatish oynasini ochadi. true — foydalanuvchi rozi bo'ldi. */
export async function promptInstall(): Promise<boolean> {
  const ev = deferred; if (!ev) return false;
  track('install_click');
  try {
    await ev.prompt();
    const { outcome } = await ev.userChoice;
    deferred = null; notify();
    if (outcome === 'accepted') { installedNow = true; set(K.done, '1'); return true; }
  } catch { /* oyna ochilmadi */ }
  return false;
}

export const dismissBanner = (): void => set(K.dismissed, String(Date.now()));
export const readBannerState = (): { visits: number; dismissedAt: number; installed: boolean } => ({ visits: Number(get(K.visits)) || 0, dismissedAt: Number(get(K.dismissed)) || 0, installed: isInstalledMarked() });

/** Hozirgi qurilma muhiti (React ichida: o'rnatish tayyor bo'lganda qayta chiziladi). */
export function useInstallEnv(inTelegram: boolean): InstallEnv {
  const [, bump] = useState(0);
  useEffect(() => { const f = () => bump((n) => n + 1); listeners.add(f); return () => { listeners.delete(f); }; }, []);
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const platform = detectPlatform(ua, typeof navigator !== 'undefined' ? navigator.maxTouchPoints : 0, typeof navigator !== 'undefined' ? navigator.platform : '');
  return { platform, standalone: isStandalone(), inApp: inAppBrowser(ua, platform, inTelegram), hasPrompt: hasInstallPrompt(), ios: platform === 'ios' ? iosBrowser(ua) : undefined };
}

// ---------------- Brauzerga o'tkazish (hisobni saqlab) ----------------
const ACC_KEY = 'bandly.account.v1';
/** Telegram'dan tashqi brauzerda ochilgan havola (?h=kod): kod sessiyaga almashtiriladi, o'quvchi shu brauzerda ham kirgan bo'ladi
 *  (Android'da o'rnatilgan ilova brauzer bilan bir xil xotirani ishlatadi, shuning uchun ilovada ham kirgan bo'ladi). */
export function redeemHandoffFromUrl(): void {
  if (typeof window === 'undefined') return;
  try {
    const u = new URL(location.href); const code = u.searchParams.get('h');
    if (!code) return;
    u.searchParams.delete('h'); history.replaceState(null, '', u.pathname + u.search + u.hash);
    if (get(ACC_KEY)) return; // bu brauzerda hisob allaqachon bor
    void fetch('/api/auth/handoff/redeem', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code }) })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((a: { token: string; nickname: string; tg: boolean; photo: string | null }) => { set(ACC_KEY, JSON.stringify({ token: a.token, nickname: a.nickname, tg: a.tg, photo: a.photo })); track('install_handoff_ok'); location.reload(); })
      .catch(() => track('install_handoff_fail'));
  } catch { /* havola buzuq — oddiy ochiladi */ }
}
