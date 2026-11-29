/* Release facts for the Android app. Update VERSION and APK_SIZE when a new
   release lands; every release attaches `ClasSync-v<VERSION>.apk`. */
export const VERSION = "1.4.0";
export const APK = `ClasSync-v${VERSION}.apk`;
export const APK_SIZE = "56 MB";

const OWNER = "https://github.com/mahtamun-hoque-fahim";
const APP_REPO = `${OWNER}/clasSync`;

export const URLS = {
  appRepo: APP_REPO,
  download: `${APP_REPO}/releases/download/v${VERSION}/${APK}`,
  web: "https://classync-214da.web.app",
  siteRepo: `${OWNER}/classync-site`,
} as const;
