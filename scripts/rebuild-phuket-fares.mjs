/**
 * Rebuild official tariff from the latest Phuket fare sheet only.
 * Removes all unrelated Krabi Links matrix prices.
 */
import fs from "node:fs";

const path = "src/lib/data/transfer-routes-data.json";
const oldRoutes = JSON.parse(fs.readFileSync(path, "utf8"));
const oldIndex = new Map(
  oldRoutes.map((route) => [`${route.fromId}>${route.toId}`, route])
);

const locationsSrc = fs.readFileSync("src/lib/data/locations.ts", "utf8");
const phuketIds = [];
for (const block of locationsSrc.split(/\r?\n  \},(?:\r?\n)/)) {
  const id = block.match(/"id": "([^"]+)"/)?.[1];
  const province = block.match(/"province": "([^"]+)"/)?.[1];
  if (id && province === "Phuket") phuketIds.push(id);
}

function prices(eco, suv, van) {
  return {
    ECO: eco,
    PREM: eco,
    SUV: suv,
    VAN: van,
    EXE: van,
    VIP: 0,
    SIG: 0,
    BUS: 0,
  };
}

function meta(fromId, toId, fallback) {
  const hit =
    oldIndex.get(`${fromId}>${toId}`) ||
    oldIndex.get(`${toId}>${fromId}`) ||
    fallback;
  return {
    distanceKm: hit?.distanceKm ?? fallback.distanceKm,
    durationMin: hit?.durationMin ?? fallback.durationMin,
    category: hit?.category ?? fallback.category,
  };
}

function addBoth(routes, fromId, toId, fare, fallback) {
  const m = meta(fromId, toId, fallback);
  const row = { ...m, prices: fare };
  routes.push({ fromId, toId, ...row });
  routes.push({ fromId: toId, toId: fromId, ...row });
}

const airportLocal = [
  { toId: "laguna-phuket", fare: prices(600, 800, 1000), km: 20, min: 35, category: "hotel" },
  { toId: "kamala-beach", fare: prices(600, 800, 1000), km: 22, min: 40, category: "beach" },
  { toId: "patong-beach", fare: prices(800, 1000, 1200), km: 48, min: 70, category: "beach" },
  { toId: "karon-beach", fare: prices(900, 1100, 1300), km: 55, min: 80, category: "beach" },
  { toId: "kata-beach", fare: prices(900, 1100, 1300), km: 55, min: 80, category: "beach" },
  { toId: "rawai-beach", fare: prices(1000, 1200, 1500), km: 60, min: 90, category: "beach" },
];

const longHaul = [
  {
    toIds: ["khao-lak-z1", "khao-lak-z2"],
    fare: prices(2500, 2800, 3500),
    km: 100,
    min: 120,
    category: "inter-province",
  },
  {
    toIds: ["khao-sok", "ratchaprapha-pier"],
    fare: prices(2900, 3200, 4000),
    km: 165,
    min: 180,
    category: "inter-province",
  },
  {
    toIds: ["krabi-town", "ao-nang-beach", "kbv-airport"],
    fare: prices(3200, 3800, 4500),
    km: 250,
    min: 210,
    category: "inter-province",
  },
  {
    toIds: ["donsak-pier", "lomprayah-donsak"],
    fare: prices(5000, 6000, 6500),
    km: 180,
    min: 200,
    category: "inter-province",
  },
  {
    toIds: ["ranong-town"],
    fare: prices(6000, 6500, 8000),
    km: 300,
    min: 270,
    category: "inter-province",
  },
  {
    toIds: ["satun-town", "hat-yai-town", "hat-yai-airport", "hat-yai-bus"],
    fare: prices(6800, 7500, 8500),
    km: 380,
    min: 330,
    category: "inter-province",
  },
  {
    toIds: ["bangkok"],
    fare: prices(12000, 15000, 18000),
    km: 850,
    min: 720,
    category: "inter-province",
  },
];

const routes = [];
const seen = new Set();

function pushUnique(fromId, toId, fare, fallback) {
  const key = `${fromId}>${toId}`;
  if (fromId === toId || seen.has(key)) return;
  seen.add(key);
  const m = meta(fromId, toId, fallback);
  routes.push({ fromId, toId, ...m, prices: fare });
}

for (const item of airportLocal) {
  const fallback = {
    distanceKm: item.km,
    durationMin: item.min,
    category: item.category,
  };
  pushUnique("phuket-airport", item.toId, item.fare, fallback);
  pushUnique(item.toId, "phuket-airport", item.fare, fallback);
}

for (const group of longHaul) {
  const fallback = {
    distanceKm: group.km,
    durationMin: group.min,
    category: group.category,
  };
  for (const origin of phuketIds) {
    for (const toId of group.toIds) {
      if (origin === toId) continue;
      pushUnique(origin, toId, group.fare, fallback);
      pushUnique(toId, origin, group.fare, fallback);
    }
  }
}

routes.sort((a, b) =>
  a.fromId === b.fromId
    ? a.toId.localeCompare(b.toId)
    : a.fromId.localeCompare(b.fromId)
);

fs.writeFileSync(path, `${JSON.stringify(routes, null, 2)}\n`);
console.log({
  phuketOrigins: phuketIds.length,
  phuketIds,
  routes: routes.length,
  sample: routes.slice(0, 3),
});
