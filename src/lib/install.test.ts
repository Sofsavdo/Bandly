import assert from 'node:assert/strict';
import { BANNER_MIN_VISITS, BANNER_SNOOZE_MS, detectPlatform, inAppBrowser, installMode, iosBrowser, shouldShowBanner } from './install';

const UA = {
  chromeAndroid: 'Mozilla/5.0 (Linux; Android 13; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
  webviewAndroid: 'Mozilla/5.0 (Linux; Android 13; SM-A546E; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0.0.0 Mobile Safari/537.36',
  safariIos: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
  chromeIos: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/124.0.0.0 Mobile/15E148 Safari/604.1',
  wkWebviewIos: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
  instagramIos: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 330.0',
  desktop: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
};

// Platforma
assert.equal(detectPlatform(UA.chromeAndroid), 'android');
assert.equal(detectPlatform(UA.safariIos), 'ios');
assert.equal(detectPlatform(UA.desktop), 'desktop');
assert.equal(detectPlatform(UA.desktop, 5, 'MacIntel'), 'ios', 'iPadOS o‘zini Mac deb ko‘rsatadi, lekin sensorli');
assert.equal(detectPlatform(UA.desktop, 0, 'MacIntel'), 'desktop', 'oddiy Mac');

// Ilova ichidagi brauzer
assert.equal(inAppBrowser(UA.chromeAndroid, 'android'), null);
assert.equal(inAppBrowser(UA.webviewAndroid, 'android'), 'other', 'Android WebView');
assert.equal(inAppBrowser(UA.chromeAndroid, 'android', true), 'telegram', 'Telegram Mini App');
assert.equal(inAppBrowser(UA.safariIos, 'ios'), null);
assert.equal(inAppBrowser(UA.chromeIos, 'ios'), null, 'Chrome iOS — tashqi brauzer');
assert.equal(inAppBrowser(UA.wkWebviewIos, 'ios'), 'other', 'iOS WKWebView: Safari belgisi yo‘q');
assert.equal(inAppBrowser(UA.instagramIos, 'ios'), 'instagram');
assert.equal(iosBrowser(UA.safariIos), 'safari'); assert.equal(iosBrowser(UA.chromeIos), 'chrome');

// Qaysi ko'rsatma
const base = { standalone: false, inApp: null, hasPrompt: false } as const;
assert.equal(installMode({ ...base, platform: 'android', standalone: true }), 'installed');
assert.equal(installMode({ ...base, platform: 'android', inApp: 'telegram' }), 'in-app', 'Telegram ichida o‘rnatib bo‘lmaydi');
assert.equal(installMode({ ...base, platform: 'android', hasPrompt: true }), 'prompt');
assert.equal(installMode({ ...base, platform: 'android' }), 'android-manual');
assert.equal(installMode({ ...base, platform: 'ios', ios: 'safari' }), 'ios-safari');
assert.equal(installMode({ ...base, platform: 'ios', ios: 'chrome' }), 'ios-other');
assert.equal(installMode({ ...base, platform: 'desktop' }), 'desktop-qr');
assert.equal(installMode({ ...base, platform: 'desktop', hasPrompt: true }), 'desktop-prompt');

// Banner qoidalari
const now = 1_800_000_000_000;
const ok = { platform: 'android' as const, standalone: false, installed: false, visits: BANNER_MIN_VISITS, dismissedAt: 0, now };
assert.equal(shouldShowBanner(ok), true);
assert.equal(shouldShowBanner({ ...ok, visits: 0 }), false, 'kirish sanalmagan — ko‘rsatilmaydi');
assert.equal(shouldShowBanner({ ...ok, visits: 1 }), true, 'birinchi kirishdan boshlab ko‘rinadi');
assert.equal(shouldShowBanner({ ...ok, platform: 'desktop' }), false, 'kompyuterda tasma yo‘q');
assert.equal(shouldShowBanner({ ...ok, standalone: true }), false);
assert.equal(shouldShowBanner({ ...ok, installed: true }), false);
assert.equal(shouldShowBanner({ ...ok, dismissedAt: now - 3 * 86_400_000 }), false, 'rad etilgan — 7 kun jim');
assert.equal(shouldShowBanner({ ...ok, dismissedAt: now - BANNER_SNOOZE_MS - 1 }), true, '7 kundan keyin yana');
console.log('install.test: OK');
