// Apple'ın resmi "Download on the App Store" rozeti. Görsel, Apple Marketing
// Tools'un önerdiği gömme bağlantısından gelir; rozet üzerinde değişiklik
// yapılmaz (Apple yönergeleri).
const BADGE_SRC =
  "https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/tr-tr";

export default function AppStoreBadge({ href }: { href: string }) {
  return (
    <a className="app-store-badge" href={href}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BADGE_SRC}
        alt="App Store'dan indirin"
        width={180}
        height={48}
      />
    </a>
  );
}
