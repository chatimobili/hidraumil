// GA4 measurement ID. Leave empty to keep Analytics disabled.
export const GA_MEASUREMENT_ID = "";

const OFFICIAL_HOSTS = ["hidraumil.com.br", "www.hidraumil.com.br"];

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: Gtag }
}

export function isOfficialHost(hostname: string) {
  return OFFICIAL_HOSTS.includes(hostname);
}

export function isPreviewHost(hostname: string) {
  return hostname === "lovable.app" || hostname.endsWith(".lovable.app");
}

export function classifyContactLink(href: string): "clique_whatsapp" | "clique_telefone" | null {
  if (/^https?:\/\/(api\.)?wa\.me\//i.test(href) || /whatsapp\.com\/send/i.test(href)) return "clique_whatsapp";
  if (/^tel:/i.test(href)) return "clique_telefone";
  return null;
}

let started = false;
export function initAnalytics() {
  if (started || typeof window === "undefined") return;
  if (!GA_MEASUREMENT_ID || !isOfficialHost(window.location.hostname)) return;
  started = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); } as Gtag;
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a) return;
    const name = classifyContactLink(a.getAttribute("href") ?? "");
    if (name) window.gtag?.(name, { link_url: a.href, page_path: window.location.pathname });
  }, { capture: true });
}

export function applyPreviewNoindex() {
  if (typeof window === "undefined" || !isPreviewHost(window.location.hostname)) return;
  let tag = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!tag) { tag = document.createElement("meta"); tag.name = "robots"; document.head.appendChild(tag); }
  tag.content = "noindex, nofollow";
}
