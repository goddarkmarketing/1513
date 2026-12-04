export const siteConfig = {
  name: "phuketlinkstaxi-tour",
  shortName: "Phuket Links",
  domain: "phuketlinkstaxi-tour.com",
  slogan: "เชื่อมทุกเส้นทางของภาคใต้",
  sloganEn: "Your Trusted Southern Thailand Transfer Network",
  tagline: "Southern Thailand Travel & Transportation Platform",
  phone: "062-6168861",
  email: "Phuketlinkstaxitour3@gmail.com",
  whatsapp: "+66 62 616 8861",
  facebook: "https://www.facebook.com/Krabilinkstaxi",
  /** @deprecated use whatsapp */
  line: "+66 62 616 8861",
  address: "Phuket Town, Phuket 83000, Thailand",
};

/** href + Nav.* message key for i18n */
export type NavItem = {
  href: string;
  labelKey:
    | "home"
    | "airportTransfer"
    | "hotelTransfer"
    | "pierTransfer"
    | "beachTransfer"
    | "cityTransfer"
    | "attractionTransfer"
    | "interProvince"
    | "fleet"
    | "priceList"
    | "tours"
    | "boatSchedules"
    | "travelInfo"
    | "articles"
    | "faq"
    | "reviews"
    | "contact";
  group?: "transfers" | "travel";
};

export const navItems: NavItem[] = [
  { href: "/", labelKey: "home" },
  {
    href: "/airport-transfer",
    labelKey: "airportTransfer",
    group: "transfers",
  },
  { href: "/hotel-transfer", labelKey: "hotelTransfer", group: "transfers" },
  { href: "/pier-transfer", labelKey: "pierTransfer", group: "transfers" },
  { href: "/beach-transfer", labelKey: "beachTransfer", group: "transfers" },
  { href: "/city-transfer", labelKey: "cityTransfer", group: "transfers" },
  {
    href: "/attraction-transfer",
    labelKey: "attractionTransfer",
    group: "transfers",
  },
  {
    href: "/inter-province-transfer",
    labelKey: "interProvince",
    group: "transfers",
  },
  { href: "/fleet", labelKey: "fleet" },
  { href: "/price-list", labelKey: "priceList" },
  { href: "/tours", labelKey: "tours", group: "travel" },
  { href: "/boat-schedules", labelKey: "boatSchedules", group: "travel" },
  { href: "/travel-info", labelKey: "travelInfo", group: "travel" },
  { href: "/articles", labelKey: "articles" },
  { href: "/faq", labelKey: "faq" },
  { href: "/reviews", labelKey: "reviews" },
  { href: "/contact", labelKey: "contact" },
];

export const transferPages = {
  "airport-transfer": {
    category: "airport" as const,
    navLabelKey: "airportTransfer" as const,
    coverImage: "/images/article-airport-transfer.png",
    locationTypes: ["airport"] as const,
    reviewIds: ["1", "2", "3"] as const,
    featuredRoutes: [
      ["phuket-airport", "patong-beach"],
      ["phuket-airport", "karon-beach"],
      ["phuket-airport", "kata-beach"],
      ["phuket-airport", "rawai-beach"],
      ["phuket-airport", "laguna-phuket"],
      ["phuket-airport", "kamala-beach"],
    ] as const,
    vehicleCodes: ["ECO", "PREM", "SUV", "VAN", "EXE", "VIP", "BUS"] as const,
  },
  "hotel-transfer": {
    category: "hotel" as const,
    navLabelKey: "hotelTransfer" as const,
    coverImage: "/images/transfer-services-bg-v3.png",
    locationTypes: ["hotel"] as const,
    reviewIds: ["3", "5", "7"] as const,
    featuredRoutes: [
      ["phuket-airport", "laguna-phuket"],
      ["phuket-airport", "patong-beach"],
      ["phuket-airport", "kamala-beach"],
      ["phuket-airport", "karon-beach"],
      ["phuket-airport", "kata-beach"],
      ["phuket-airport", "rawai-beach"],
    ] as const,
    vehicleCodes: ["ECO", "PREM", "SUV", "VAN", "EXE", "VIP", "BUS"] as const,
  },
  "pier-transfer": {
    category: "pier" as const,
    navLabelKey: "pierTransfer" as const,
    coverImage: "/images/article-pier-phi-phi.png",
    locationTypes: ["pier"] as const,
    reviewIds: ["5", "6", "1"] as const,
    featuredRoutes: [
      ["phuket-airport", "donsak-pier"],
      ["phuket-town", "donsak-pier"],
      ["patong-beach", "donsak-pier"],
      ["phuket-airport", "ratchaprapha-pier"],
      ["phuket-town", "ratchaprapha-pier"],
      ["patong-beach", "ratchaprapha-pier"],
    ] as const,
    vehicleCodes: ["ECO", "PREM", "SUV", "VAN", "EXE", "VIP", "BUS"] as const,
  },
  "beach-transfer": {
    category: "beach" as const,
    navLabelKey: "beachTransfer" as const,
    coverImage: "/images/article-ao-nang-railay.png",
    locationTypes: ["beach"] as const,
    reviewIds: ["2", "6", "1"] as const,
    featuredRoutes: [
      ["phuket-airport", "patong-beach"],
      ["phuket-airport", "kamala-beach"],
      ["phuket-airport", "karon-beach"],
      ["phuket-airport", "kata-beach"],
      ["phuket-airport", "rawai-beach"],
      ["patong-beach", "ao-nang-beach"],
    ] as const,
    vehicleCodes: ["ECO", "PREM", "SUV", "VAN", "EXE", "VIP", "BUS"] as const,
  },
  "city-transfer": {
    category: "city" as const,
    navLabelKey: "cityTransfer" as const,
    coverImage: "/images/transfer-services-bg-v2.png",
    locationTypes: ["city"] as const,
    reviewIds: ["7", "4", "3"] as const,
    featuredRoutes: [
      ["phuket-town", "krabi-town"],
      ["phuket-town", "hat-yai-town"],
      ["phuket-town", "satun-town"],
      ["phuket-town", "ranong-town"],
      ["phuket-town", "bangkok"],
      ["phuket-airport", "krabi-town"],
    ] as const,
    vehicleCodes: ["ECO", "PREM", "SUV", "VAN", "EXE", "VIP", "BUS"] as const,
  },
  "attraction-transfer": {
    category: "attraction" as const,
    navLabelKey: "attractionTransfer" as const,
    coverImage: "/images/tours/emerald-pool.jpg",
    locationTypes: ["attraction", "temple", "park", "viewpoint"] as const,
    reviewIds: ["7", "6", "2"] as const,
    featuredRoutes: [
      ["phuket-airport", "khao-sok"],
      ["phuket-airport", "ratchaprapha-pier"],
      ["phuket-airport", "khao-lak-z1"],
      ["patong-beach", "khao-sok"],
      ["phuket-town", "khao-lak-z1"],
      ["phuket-town", "ratchaprapha-pier"],
    ] as const,
    vehicleCodes: ["ECO", "PREM", "SUV", "VAN", "EXE", "VIP", "BUS"] as const,
  },
  "inter-province-transfer": {
    category: "inter-province" as const,
    navLabelKey: "interProvince" as const,
    coverImage: "/images/article-inter-province.png",
    locationTypes: ["province", "city", "airport"] as const,
    reviewIds: ["4", "7", "1"] as const,
    featuredRoutes: [
      ["phuket-airport", "ao-nang-beach"],
      ["phuket-airport", "krabi-town"],
      ["phuket-airport", "kbv-airport"],
      ["phuket-airport", "hat-yai-airport"],
      ["phuket-airport", "bangkok"],
      ["phuket-airport", "ranong-town"],
    ] as const,
    vehicleCodes: ["ECO", "PREM", "SUV", "VAN", "EXE", "VIP", "BUS"] as const,
  },
};

export type TransferPageKey = keyof typeof transferPages;
