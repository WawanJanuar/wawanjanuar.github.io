// Ported verbatim from design-handoff/design/Main.dc.html's renderVals() —
// `insights` and `pfItems` arrays. Add new entries at the end; the newest
// portfolio update should lead `pfItems` (it's rendered as the default-selected tab).

export interface Insight {
  channel: string;
  icon: string;
  date: string;
  title: string;
  points: string[];
  question: string;
  img: string;
  alt: string;
  badgeLabel: string;
  badgeValue: string;
  badgeSub: string;
}

export const insights: Insight[] = [
  {
    channel: "bitcoin-insight",
    icon: "₿",
    date: "21 SEP 2026",
    title: "Harga BTC sekarang di bawah modal institusi.",
    points: [
      "Rata-rata harga beli corporate treasury ada di sekitar $80.450. Harga BTC sekarang di bawahnya, artinya institusi sedang dalam posisi rugi.",
      "Net purchase institusi melambat, cuma sekitar 5,9K BTC dalam tiga bulan. Pemain besar lagi hati-hati.",
      "Secara teknikal, struktur downtrend besar sudah rusak dan muncul potensi double bottom.",
    ],
    question: "Bull atau bear? Struktur turun sudah patah. Apakah ini saatnya akumulasi?",
    img: "/assets/cw/discord-btc-insight.webp",
    alt: "Screenshot channel bitcoin-insight di Discord Wawan Capital Office: chart BTC dan grafik Glassnode cost basis corporate treasury",
    badgeLabel: "BREAK-EVEN INSTITUSI",
    badgeValue: "$80,451",
    badgeSub: "Treasury cost basis",
  },
];

export interface PortfolioUpdate {
  date: string;
  badge: string;
  title: string;
  summary: string;
  img: string;
  alt: string;
}

export const pfItems: PortfolioUpdate[] = [
  {
    date: "6 DES 2026",
    badge: "UPDATE TERBARU",
    title: "Mayoritas di USDT, BTC 18,7%.",
    summary: "USDT 47,4% · BTC 18,7% · ETH 17,4% · HYPE 9% · ASTER 4,8% · USDGO 2,7%",
    img: "/assets/cw/pff-1206.webp",
    alt: "Alokasi portofolio 6 Desember 2026",
  },
  {
    date: "21 SEP 2026",
    badge: "HOLD SAMPAI 2027",
    title: "Komposisi hold sampai 2027.",
    summary: "USDT 43,1% · ETH 21,9% · BTC 18,6% · ASTER 2,9% · sisanya Rupiah, TRON, SGD",
    img: "/assets/cw/pff-0921.webp",
    alt: "Alokasi portofolio 21 September 2026",
  },
  {
    date: "21 SEP 2026",
    badge: "AKUN KECIL",
    title: "Akun kecil, ikut komposisi call.",
    summary: "Modal $650, naik 10%+ dalam kurang dari sebulan.",
    img: "/assets/cw/pff-0921-small.webp",
    alt: "Saldo akun kecil dengan BTC, ETH, USDT, HYPE, ASTER",
  },
  {
    date: "5 SEP 2026",
    badge: "UPDATE",
    title: "Mayoritas USDT 85%.",
    summary: "USDT 85% · BTC 11% · Rupiah 2% · SGD 1%",
    img: "/assets/cw/pff-0905.webp",
    alt: "Alokasi portofolio 5 September 2026",
  },
  {
    date: "22 AGU 2026",
    badge: "UPDATE",
    title: "Properti PIK 2 dominan.",
    summary: "Pantai Indah Kapuk 2 78% · BTC 11% · USDT 8% · Rupiah 2% · SGD 1%",
    img: "/assets/cw/pff-0822.webp",
    alt: "Alokasi portofolio 22 Agustus 2026",
  },
];
