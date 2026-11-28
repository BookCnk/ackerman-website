export type StockStatus = "IN_STOCK" | "PRE_ORDER" | "SERVICE_ONLY";

export type VehicleModel = {
  id: string;
  year: string;
  make: string;
  model: string;
  submodel: string;
  label: string;
  chassisCode: string;
};

export type CatalogItem = {
  id: string;
  sku: string;
  name: string;
  category: string;
  brand: string;
  image: string;
  galleryImages?: string[];
  partPrice: number;
  laborPrice: number;
  installHours: number;
  stockStatus: StockStatus;
  stockQty: number;
  leadTimeDays: number;
  compatibleVehicles: string[];
  specs: string[];
  warrantyMonths: number;
  warrantyKm: number;
};

export function getSmartProductGallery(
  categoryName?: string,
  brand?: string,
  productName?: string
): string[] {
  const normCat = (categoryName || "").toLowerCase();
  const normBrand = (brand || "").toLowerCase();
  const normName = (productName || "").toLowerCase();

  // 1. Tires: User explicitly requested: "สำหรับยางก็ใช้รูปเดียวกันหมดเลยก็ได้เพราะมันแค่ยาง"
  if (normCat.includes("tire") || normCat.includes("ยาง") || normBrand.includes("michelin") || normBrand.includes("bridgestone") || normBrand.includes("yokohama") || normBrand.includes("continental") || normBrand.includes("dunlop") || normBrand.includes("hankook") || normBrand.includes("pirelli") || normBrand.includes("toyo")) {
    return [
      "/images/products/tire-michelin-ps5.webp",
      "/images/products/tire-installed-car.jpg",
      "/images/products/tire-racing-wheel.jpg",
      "/sites/urban/discover-wheels.webp",
    ];
  }

  // 2. Wheels: Enkei specific models
  if (normName.includes("rpf1")) {
    return [
      "/images/products/wheel-enkei-rpf1.jpg",
      "/images/products/wheel-enkei-rpf1-car.jpg",
      "/sites/urban/discover-wheels.webp",
      "/sites/ind/cat-wheels.jpg",
    ];
  }
  if (normName.includes("pf07")) {
    return [
      "/images/products/wheel-enkei-pf07.jpg",
      "/images/products/wheel-enkei-rpf1-car.jpg",
      "/sites/urban/discover-wheels.webp",
      "/sites/ind/cat-wheels.jpg",
    ];
  }
  if (normName.includes("pf05")) {
    return [
      "/images/products/wheel-enkei-pf05.jpg",
      "/images/products/wheel-enkei-rpf1-car.jpg",
      "/sites/urban/discover-wheels.webp",
      "/sites/ind/cat-wheels.jpg",
    ];
  }
  if (normName.includes("nt03rr")) {
    return [
      "/images/products/wheel-enkei-nt03rr.jpg",
      "/images/products/wheel-enkei-rpf1-car.jpg",
      "/sites/urban/discover-wheels.webp",
      "/sites/ind/cat-wheels.jpg",
    ];
  }
  if (normName.includes("gtc02")) {
    return [
      "/images/products/wheel-enkei-gtc02.jpg",
      "/images/products/wheel-enkei-rpf1-car.jpg",
      "/sites/urban/discover-wheels.webp",
      "/sites/ind/cat-wheels.jpg",
    ];
  }
  if (normBrand.includes("enkei") || normName.includes("enkei")) {
    return [
      "/images/products/wheel-enkei-rpf1.jpg",
      "/images/products/wheel-enkei-rpf1-car.jpg",
      "/sites/urban/discover-wheels.webp",
      "/sites/ind/cat-wheels.jpg",
    ];
  }

  // 3. Wheels: RAYS / Volk Racing
  if (normBrand.includes("rays") || normBrand.includes("volk") || normName.includes("te37") || normName.includes("gram lights") || normName.includes("ce28")) {
    return [
      "/images/products/wheel-rays-te37.jpg",
      "/images/products/wheel-rays-te37-car.jpg",
      "/sites/urban/discover-wheels.webp",
      "/sites/ind/cat-wheels.jpg",
    ];
  }

  // 4. Wheels: BBS (LM, FI-R, Super RS, CH-R)
  if (normName.includes("fi-r")) {
    return [
      "/images/products/wheel-bbs-fir.jpg",
      "/sites/ind/hero-g87-m2.jpg",
      "/sites/ind/latest-bbs-g99-m5.jpg",
      "/sites/urban/discover-wheels.webp",
    ];
  }
  if (normBrand.includes("bbs") || normName.includes("bbs")) {
    return [
      "/images/products/wheel-bbs-lm.jpg",
      "/sites/ind/latest-bbs-g99-m5.jpg",
      "/sites/ind/hero-g87-m2.jpg",
      "/sites/urban/discover-wheels.webp",
    ];
  }

  // Other Wheels fallback
  if (normCat.includes("wheel") || normCat.includes("ล้อ") || normBrand.includes("vossen") || normBrand.includes("lenso") || normBrand.includes("oz racing") || normBrand.includes("ssr") || normBrand.includes("hre")) {
    return [
      "/images/products/wheel-enkei-rpf1.jpg",
      "/images/products/wheel-rays-te37.jpg",
      "/images/products/wheel-bbs-lm.jpg",
      "/images/products/wheel-rays-te37-car.jpg",
    ];
  }

  // 5. Brakes (Calipers, Rotors, Pads)
  if (normCat.includes("caliper") || normCat.includes("pad") || normCat.includes("rotor") || normCat.includes("brake") || normCat.includes("เบรก") || normBrand.includes("brembo") || normBrand.includes("endless") || normBrand.includes("ap racing") || normName.includes("brembo") || normName.includes("ap racing") || normName.includes("endless")) {
    return [
      "/images/products/brake-brembo-gt6.jpg",
      "/images/products/brake-brembo-car.jpg",
      "/images/products/brake-brembo-detail.jpg",
      "/sites/ind/cat-brakes.jpg",
    ];
  }

  // 6. Suspension: Bilstein, KW, Tein, Profender, H.Drive
  if (normBrand.includes("bilstein") || normName.includes("bilstein")) {
    return [
      "/images/products/susp-bilstein-b16.jpg",
      "/images/products/susp-coilover-installed.jpg",
      "/sites/ind/brand-fallline.jpg",
      "/sites/ind/cat-suspension.jpg",
    ];
  }
  if (normBrand.includes("kw") || normName.includes("kw ")) {
    return [
      "/images/products/susp-kw-v3.png",
      "/images/products/susp-coilover-installed.jpg",
      "/sites/ind/brand-fallline.jpg",
      "/sites/ind/cat-suspension.jpg",
    ];
  }
  if (normBrand.includes("tein") || normName.includes("tein")) {
    return [
      "/images/products/susp-tein-rx1.jpg",
      "/images/products/susp-coilover-installed.jpg",
      "/sites/ind/brand-fallline.jpg",
      "/sites/ind/cat-suspension.jpg",
    ];
  }
  if (normCat.includes("shock") || normCat.includes("suspension") || normCat.includes("spring") || normCat.includes("ช่วงล่าง") || normBrand.includes("profender") || normBrand.includes("h.drive")) {
    return [
      "/images/products/susp-bilstein-b16.jpg",
      "/images/products/susp-kw-v3.png",
      "/images/products/susp-coilover-installed.jpg",
      "/sites/ind/cat-suspension.jpg",
    ];
  }

  // 7. Engine Oil & Maintenance Fluids
  if (normCat.includes("oil") || normCat.includes("น้ำมัน") || normBrand.includes("motul") || normBrand.includes("castrol") || normBrand.includes("liqui moly") || normName.includes("motul") || normName.includes("castrol")) {
    return [
      "/images/products/oil-motul-300v.png",
      "/sites/ind/cat-performance.jpg",
      "/images/service-1.webp",
      "/images/service-3.webp",
    ];
  }

  // 8. Exhaust
  if (normCat.includes("exhaust") || normCat.includes("ท่อ") || normBrand.includes("eisenmann") || normBrand.includes("akrapov") || normBrand.includes("supersprint")) {
    return [
      "/sites/ind/cat-exhaust.jpg",
      "/sites/ind/brand-eisenmann.jpg",
      "/sites/urban/one-jesy-gwagon.webp",
      "/sites/urban/banner-avontur.webp",
    ];
  }

  // 9. Air Filter & Carbon Intake
  if (normCat.includes("filter") || normCat.includes("กรอง") || normBrand.includes("eventuri") || normBrand.includes("k&n")) {
    return [
      "/sites/ind/brand-eventuri.jpg",
      "/sites/urban/discover-parts.webp",
      "/images/service-2.webp",
      "/sites/ind/hero-g65-x5.jpg",
    ];
  }

  // 10. Body Parts, Spoilers, Aero
  if (normCat.includes("body") || normCat.includes("spoiler") || normCat.includes("แต่ง") || normCat.includes("carbon") || normBrand.includes("alpha-n") || normBrand.includes("3d design")) {
    return [
      "/sites/ind/cat-exterior.jpg",
      "/sites/urban/discover-carbon-fibre.webp",
      "/sites/ind/brand-alphan.jpg",
      "/sites/urban/one-visionnaire.webp",
    ];
  }

  // General Fallback
  return [
    "/images/products/wheel-enkei-rpf1.jpg",
    "/images/products/brake-brembo-gt6.jpg",
    "/images/products/susp-bilstein-b16.jpg",
    "/images/products/tire-michelin-ps5.webp",
  ];
}

export function getSmartProductImage(
  categoryName?: string,
  brand?: string,
  productName?: string
): string {
  const normCat = (categoryName || "").toLowerCase();
  const normBrand = (brand || "").toLowerCase();
  const normName = (productName || "").toLowerCase();

  // 1. Tires: Single clean photo for all tires as requested by user
  if (normCat.includes("tire") || normCat.includes("ยาง") || normBrand.includes("michelin") || normBrand.includes("bridgestone") || normBrand.includes("yokohama") || normBrand.includes("continental") || normBrand.includes("dunlop") || normBrand.includes("hankook") || normBrand.includes("pirelli") || normBrand.includes("toyo") || normName.includes("alenza") || normName.includes("turanza") || normName.includes("potenza") || normName.includes("pilot sport")) {
    return "/images/products/tire-michelin-ps5.webp";
  }

  // 2. Wheels: Enkei exact models
  if (normName.includes("rpf1")) return "/images/products/wheel-enkei-rpf1.jpg";
  if (normName.includes("pf07")) return "/images/products/wheel-enkei-pf07.jpg";
  if (normName.includes("pf05")) return "/images/products/wheel-enkei-pf05.jpg";
  if (normName.includes("nt03rr")) return "/images/products/wheel-enkei-nt03rr.jpg";
  if (normName.includes("gtc02")) return "/images/products/wheel-enkei-gtc02.jpg";
  if (normBrand.includes("enkei") || normName.includes("enkei")) return "/images/products/wheel-enkei-rpf1.jpg";

  // 3. Wheels: RAYS / Volk Racing
  if (normBrand.includes("rays") || normBrand.includes("volk") || normName.includes("te37") || normName.includes("gram lights") || normName.includes("ce28")) {
    return "/images/products/wheel-rays-te37.jpg";
  }

  // 4. Wheels: BBS
  if (normName.includes("fi-r")) return "/images/products/wheel-bbs-fir.jpg";
  if (normBrand.includes("bbs") || normName.includes("bbs")) return "/images/products/wheel-bbs-lm.jpg";

  // Other wheels
  if (normCat.includes("wheel") || normCat.includes("ล้อ")) {
    return "/images/products/wheel-enkei-rpf1.jpg";
  }

  // 5. Brakes (Calipers, Rotors, Pads)
  if (normCat.includes("caliper") || normCat.includes("pad") || normCat.includes("rotor") || normCat.includes("brake") || normCat.includes("เบรก") || normBrand.includes("brembo") || normBrand.includes("endless") || normBrand.includes("ap racing") || normName.includes("brembo") || normName.includes("ap racing") || normName.includes("endless")) {
    return "/images/products/brake-brembo-gt6.jpg";
  }

  // 6. Suspension
  if (normBrand.includes("bilstein") || normName.includes("bilstein")) {
    return "/images/products/susp-bilstein-b16.jpg";
  }
  if (normBrand.includes("kw") || normName.includes("kw ")) {
    return "/images/products/susp-kw-v3.png";
  }
  if (normBrand.includes("tein") || normName.includes("tein")) {
    return "/images/products/susp-tein-rx1.jpg";
  }
  if (normCat.includes("shock") || normCat.includes("suspension") || normCat.includes("spring") || normCat.includes("ช่วงล่าง")) {
    return "/images/products/susp-bilstein-b16.jpg";
  }

  // 7. Engine Oil
  if (normCat.includes("oil") || normCat.includes("น้ำมัน") || normBrand.includes("motul") || normBrand.includes("castrol") || normBrand.includes("liqui moly") || normName.includes("motul") || normName.includes("castrol") || normName.includes("molygen")) {
    return "/images/products/oil-motul-300v.png";
  }

  // 8. Exhaust
  if (normCat.includes("exhaust") || normCat.includes("ท่อ") || normBrand.includes("eisenmann") || normBrand.includes("akrapov") || normBrand.includes("supersprint")) {
    return "/sites/ind/cat-exhaust.jpg";
  }

  // 9. Air Filter
  if (normCat.includes("filter") || normCat.includes("กรอง") || normBrand.includes("eventuri") || normBrand.includes("k&n")) {
    return "/sites/ind/brand-eventuri.jpg";
  }

  // 10. Body & Exterior
  if (normCat.includes("body") || normCat.includes("spoiler") || normCat.includes("แต่ง") || normCat.includes("carbon")) {
    return "/sites/ind/cat-exterior.jpg";
  }

  // 11. Batteries
  if (normCat.includes("battery") || normCat.includes("แบต")) return "/sites/ind/cat-performance.jpg";

  // General Fallback
  return "/images/products/wheel-enkei-rpf1.jpg";
}

export function getCategoryFallbackImage(categoryName?: string): string {
  return getSmartProductImage(categoryName);
}

export function getCategoryLaborInfo(categoryName?: string): {
  laborPrice: number;
  installHours: number;
  warrantyMonths: number;
  warrantyKm: number;
} {
  const norm = (categoryName || "").toLowerCase();
  if (norm.includes("oil") || norm.includes("น้ำมัน") || norm.includes("filter") || norm.includes("กรอง")) {
    return { laborPrice: 500, installHours: 1, warrantyMonths: 6, warrantyKm: 10000 };
  }
  if (norm.includes("tire") || norm.includes("ยาง")) {
    return { laborPrice: 600, installHours: 1, warrantyMonths: 24, warrantyKm: 50000 };
  }
  if (norm.includes("wheel") || norm.includes("ล้อ")) {
    return { laborPrice: 800, installHours: 1.5, warrantyMonths: 24, warrantyKm: 40000 };
  }
  if (norm.includes("brake") || norm.includes("caliper") || norm.includes("pad") || norm.includes("rotor") || norm.includes("เบรก")) {
    return { laborPrice: 1000, installHours: 1.5, warrantyMonths: 12, warrantyKm: 20000 };
  }
  if (norm.includes("battery") || norm.includes("แบต")) {
    return { laborPrice: 500, installHours: 0.5, warrantyMonths: 12, warrantyKm: 20000 };
  }
  if (norm.includes("shock") || norm.includes("suspension") || norm.includes("spring") || norm.includes("ช่วงล่าง")) {
    return { laborPrice: 2500, installHours: 3, warrantyMonths: 24, warrantyKm: 40000 };
  }
  if (norm.includes("exhaust") || norm.includes("ท่อ") || norm.includes("body") || norm.includes("spoiler") || norm.includes("แต่ง")) {
    return { laborPrice: 3500, installHours: 4, warrantyMonths: 24, warrantyKm: 40000 };
  }
  return { laborPrice: 800, installHours: 1.5, warrantyMonths: 12, warrantyKm: 20000 };
}

export function buildItemSpecs(
  brand?: string,
  model?: string,
  attributes?: Record<string, any>,
  categoryName?: string
): string[] {
  const specs: string[] = [];
  const attrs = attributes || {};

  // 1. Description from attributes or fallback
  if (attrs.description && typeof attrs.description === "string") {
    specs.push(attrs.description);
  } else {
    specs.push(`อะไหล่และอุปกรณ์ตกแต่งมาตรฐานศูนย์ Ackermann Garage (${categoryName || "Performance"})`);
  }

  // 2. Fitment / Size detail
  if (attrs.carModel) {
    specs.push(`รุ่นรถที่รองรับ: ${attrs.carModel}`);
  } else if (attrs.tireSize || attrs.size_label) {
    specs.push(`ขนาดและสเปก: ${attrs.tireSize || attrs.size_label}`);
  } else if (attrs.volume) {
    specs.push(`ปริมาตรบรรจุ: ${attrs.volume}${attrs.viscosity ? ` • ความหนืด ${attrs.viscosity}` : ""}`);
  } else if (attrs.amp) {
    specs.push(`ขนาดไฟ: ${attrs.amp}Ah (${attrs.cca ? `${attrs.cca} CCA` : "มาตรฐานสูง"})`);
  } else if (model) {
    specs.push(`ซีรีส์/โมเดล: ${model}`);
  } else {
    specs.push("รองรับการติดตั้งกับรถยุโรปและรถญี่ปุ่นสมรรถนะสูง");
  }

  // 3. Brand & Quality guarantee
  if (brand && brand !== "Ackermann Standard") {
    specs.push(`แบรนด์ ${brand} แท้ 100% พร้อมบันทึกรับประกันลงระบบ ERP`);
  } else {
    specs.push("ผ่านการตรวจเช็กและบันทึกลงระบบคลังสินค้า ERP เรียบร้อย");
  }

  return specs;
}

export type ShowcaseBuild = {
  id: string;
  title: string;
  vehicleId: string;
  vehicleLabel: string;
  categoryTag: string;
  heroImage: string;
  galleryImages: string[];
  ownerHandle: string;
  completedDate: string;
  summary: string;
  stanceSpecs: {
    suspension: string;
    wheels: string;
    brakes: string;
    exhaustOrAero: string;
  };
  partIds: string[];
};

export type IndCategory = {
  id: string;
  title: string;
  enTitle: string;
  desc: string;
  image: string;
  startPrice: number;
};

export type IndBrand = {
  id: string;
  name: string;
  country: string;
  specialty: string;
  image: string;
};

export type UrbanBanner = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  linkText: string;
  vehicleId: string;
};

export type UrbanOneOfOne = {
  id: string;
  name: string;
  specs: string;
  image: string;
  owner: string;
};

export type UrbanDiscover = {
  id: string;
  title: string;
  desc: string;
  image: string;
};

export type ErpBookingRecord = {
  bookingNo: string;
  createdAt: string;
  appointmentDate: string;
  appointmentSlot: string;
  customerName: string;
  customerPhone: string;
  licensePlate: string;
  vehicleLabel: string;
  bayAssigned: string;
  partsReadiness:
    | "อะไหล่พร้อมแล้ว (Parts Ready)"
    | "รอพัสดุส่งถึงร้าน (Inbound Pending)"
    | "บริการทั่วไป (General Service)";
  repairStage: 1 | 2 | 3 | 4;
  items: {
    sku: string;
    name: string;
    partPrice: number;
    laborPrice: number;
    stockStatus: StockStatus;
  }[];
  partsTotal: number;
  laborTotal: number;
  grandTotal: number;
  depositPaid: number;
  remainingBalance: number;
  paymentGatewayRef: string;
  paymentMethod: "PROMPTPAY_QR" | "CREDIT_CARD";
};

export type WarrantyRecord = {
  certNo: string;
  productName: string;
  sku: string;
  serialOrDot: string;
  licensePlate: string;
  vehicleLabel: string;
  installedDate: string;
  expiryDate: string;
  installedKm: number;
  maxWarrantyKm: number;
  status: "ACTIVE" | "EXPIRED";
};

/* =========================================================================
   IND DISTRIBUTION: 8 SHOP BY CATEGORY TILES (Real Assets from ind-distribution.com)
   ========================================================================= */
export const IND_CATEGORIES: IndCategory[] = [
  {
    id: "performance",
    title: "Performance & Engine",
    enTitle: "PERFORMANCE",
    desc: "Eventuri Carbon Intake, Charge Pipes, ECU Tuning",
    image: "/sites/ind/cat-performance.jpg",
    startPrice: 65000,
  },
  {
    id: "exterior",
    title: "Exterior & Aero Carbon",
    enTitle: "EXTERIOR",
    desc: "Alpha-N Carbon Vented Fenders, 3D Design Splitters",
    image: "/sites/ind/cat-exterior.jpg",
    startPrice: 85000,
  },
  {
    id: "exhaust",
    title: "Exhaust Systems",
    enTitle: "EXHAUST",
    desc: "Eisenmann Performance Exhaust, Akrapovič Titanium",
    image: "/sites/ind/cat-exhaust.jpg",
    startPrice: 168000,
  },
  {
    id: "interior",
    title: "Interior & Steering",
    enTitle: "INTERIOR",
    desc: "Karbonius Carbon Wheels, JQ MadTrace Magnetic Paddles",
    image: "/sites/ind/cat-interior.jpg",
    startPrice: 28000,
  },
  {
    id: "suspension",
    title: "Suspension & Coilovers",
    enTitle: "SUSPENSION",
    desc: "KW Clubsport / V3 Inox-Line, Fall-Line Monoballs",
    image: "/sites/ind/cat-suspension.jpg",
    startPrice: 98000,
  },
  {
    id: "wheels",
    title: "Forged Wheels & Fitment",
    enTitle: "WHEELS",
    desc: "BBS FI-R Evo, BBS TS-C Forged, Michelin Pilot Sport",
    image: "/sites/ind/cat-wheels.jpg",
    startPrice: 245000,
  },
  {
    id: "brakes",
    title: "Brake Upgrades & Ceramic",
    enTitle: "BRAKES",
    desc: "MMX Carbon Ceramic, Brembo GT 6-Pot, 2-Piece Rotors",
    image: "/sites/ind/cat-brakes.jpg",
    startPrice: 135000,
  },
  {
    id: "lifestyle",
    title: "Lifestyle & Apparel",
    enTitle: "LIFESTYLE",
    desc: "Garage Welt Skate Decks, IND Heritage Accessories",
    image: "/sites/ind/cat-lifestyle.jpg",
    startPrice: 2900,
  },
];

/* =========================================================================
   IND DISTRIBUTION: 12 DISTRIBUTED BRANDS (Real Assets from ind-distribution.com)
   ========================================================================= */
export const IND_BRANDS: IndBrand[] = [
  {
    id: "3ddesign",
    name: "3D Design",
    country: "Japan",
    specialty: "Aero & Carbon Tuning",
    image: "/sites/ind/brand-3ddesign.jpg",
  },
  {
    id: "acexxon",
    name: "Acexxon",
    country: "USA",
    specialty: "Rear Reflector Inserts & Styling",
    image: "/sites/ind/brand-acexxon.jpg",
  },
  {
    id: "alphan",
    name: "Alpha-N",
    country: "Germany",
    specialty: "Lightweight Carbon Bodywork",
    image: "/sites/ind/brand-alphan.jpg",
  },
  {
    id: "canchecked",
    name: "CANchecked",
    country: "Germany",
    specialty: "OLED Integrated Displays & Telemetry",
    image: "/sites/ind/brand-canchecked.jpg",
  },
  {
    id: "eisenmann",
    name: "Eisenmann",
    country: "Germany",
    specialty: "Handcrafted Performance Exhausts",
    image: "/sites/ind/brand-eisenmann.jpg",
  },
  {
    id: "eventuri",
    name: "Eventuri",
    country: "UK",
    specialty: "Patent Carbon Fiber Intake Systems",
    image: "/sites/ind/brand-eventuri.jpg",
  },
  {
    id: "fallline",
    name: "Fall-Line Motorsports",
    country: "USA",
    specialty: "Billet Suspension & Monoball Bushings",
    image: "/sites/ind/brand-fallline.jpg",
  },
  {
    id: "ind",
    name: "IND Distribution",
    country: "USA",
    specialty: "Custom Paint-Matched OEM & Bespoke Parts",
    image: "/sites/ind/brand-ind.jpg",
  },
  {
    id: "karbonius",
    name: "Karbonius",
    country: "Spain",
    specialty: "Pre-Preg Autoclave Carbon Fiber",
    image: "/sites/ind/brand-karbonius.jpg",
  },
  {
    id: "mmx",
    name: "MMX Performance",
    country: "UK",
    specialty: "Billet Drivetrain & Carbon Ceramic Brakes",
    image: "/sites/ind/brand-mmx.jpg",
  },
  {
    id: "supersprint",
    name: "Supersprint",
    country: "Italy",
    specialty: "T304 Stainless Headers & Downpipes",
    image: "/sites/ind/brand-supersprint.jpg",
  },
  {
    id: "trevora",
    name: "Trevora",
    country: "USA",
    specialty: "Titanium Fasteners & Hardware",
    image: "/sites/ind/brand-trevora.jpg",
  },
];

/* =========================================================================
   URBAN AUTOMOTIVE: BESPOKE FULLSCREEN BANNERS (Real Assets from urban-automotive.com)
   ========================================================================= */
export const URBAN_BANNERS: UrbanBanner[] = [
  {
    id: "urban-avontur",
    title: "Urban Widetrack Avontur",
    subtitle: "Commanding road presence with extended stance and precision carbon styling.",
    badge: "NEW PROGRAMME",
    image: "/sites/urban/banner-avontur.webp",
    linkText: "Explore Avontur Build",
    vehicleId: "urban-defender-110",
  },
  {
    id: "urban-defender",
    title: "Land Rover Defender",
    subtitle: "The definitive bespoke modification programme for Defender 90 & 110.",
    badge: "FLAGSHIP",
    image: "/sites/urban/banner-defender-grey.webp",
    linkText: "Configure Defender",
    vehicleId: "urban-defender-110",
  },
  {
    id: "urban-range-rover",
    title: "Range Rover L460",
    subtitle: "Architectural carbon fiber aero elements and forged luxury wheels.",
    badge: "LUXURY ARCHITECTURE",
    image: "/sites/urban/banner-range-rover-l460.webp",
    linkText: "Discover L460",
    vehicleId: "urban-rr-l460",
  },
  {
    id: "urban-urus-se",
    title: "Lamborghini Urus SE",
    subtitle: "Hybrid hyper-SUV aggressive carbon widening and motorsport aero kit.",
    badge: "HYPER SUV",
    image: "/sites/urban/banner-urus-se.webp",
    linkText: "View Urus SE",
    vehicleId: "urban-urus-se",
  },
  {
    id: "urban-gwagon",
    title: "Mercedes G-Wagon Widetrack",
    subtitle: "Iconic box-flare carbon widening, roof LED pod, and 24-inch custom forged wheels.",
    badge: "WIDETRACK BESPOKE",
    image: "/sites/urban/banner-g-wagon.webp",
    linkText: "Explore G-Wagon",
    vehicleId: "urban-g63-amg",
  },
];

/* =========================================================================
   URBAN AUTOMOTIVE: "ONE OF ONE" BESPOKE CAROUSEL (Real Assets from urban-automotive.com)
   ========================================================================= */
export const URBAN_ONE_OF_ONE: UrbanOneOfOne[] = [
  {
    id: "one-visionnaire",
    name: "Urban Visionnaire",
    specs: "Full Carbon Aerodynamics • Satin Midnight Wrap • 24\" Forged Wheels",
    image: "/sites/urban/one-visionnaire.webp",
    owner: "Bespoke Commission 01",
  },
  {
    id: "one-the-boss",
    name: "The Boss Cullinan",
    specs: "Black Badge Rolls-Royce Cullinan • Urban Widebody • Starlight Stance",
    image: "/sites/urban/one-the-boss-cullinan.webp",
    owner: "Bespoke Commission 02",
  },
  {
    id: "one-kim",
    name: "Kim's Range Rover L460",
    specs: "Ghost Grey Exterior • Bespoke Quilted Cognac Leather • Urban Billet Accents",
    image: "/sites/urban/one-kim-range-rover.webp",
    owner: "Bespoke Commission 03",
  },
  {
    id: "one-jesy",
    name: "Jesy G-Wagon Widetrack",
    specs: "Obsidian Black • Full Exposed Visual Carbon • Side-Exit Titanium Exhaust",
    image: "/sites/urban/one-jesy-gwagon.webp",
    owner: "Bespoke Commission 04",
  },
  {
    id: "one-scott",
    name: "Scott Cullinan Overfinch",
    specs: "Two-Tone Satin Aluminum • Bespoke Urban 24\" Vossen Forged",
    image: "/sites/urban/one-scott-cullinan.webp",
    owner: "Bespoke Commission 05",
  },
  {
    id: "one-grigio",
    name: "Grigio Telesto Range Rover Sport",
    specs: "Porsche Grigio Telesto Paint • Full Gloss Carbon Aero • Brembo GT 6-Pot",
    image: "/sites/urban/one-grigio-rrs.webp",
    owner: "Bespoke Commission 06",
  },
  {
    id: "one-verde",
    name: "Verde Gea Defender Widetrack",
    specs: "Matte Verde Gea • Urban Roof Pod • Milltek Performance Exhaust",
    image: "/sites/urban/one-verde-defender.webp",
    owner: "Bespoke Commission 07",
  },
];

/* =========================================================================
   URBAN AUTOMOTIVE: "DISCOVER URBAN" CAROUSEL (Real Assets from urban-automotive.com)
   ========================================================================= */
export const URBAN_DISCOVER: UrbanDiscover[] = [
  {
    id: "disc-showroom",
    title: "Showroom",
    desc: "Step inside our flagship styling and performance gallery.",
    image: "/sites/urban/discover-showroom.webp",
  },
  {
    id: "disc-wheels",
    title: "Bespoke Wheels",
    desc: "Forged alloy wheels tailored down to the millimetre.",
    image: "/sites/urban/discover-wheels.webp",
  },
  {
    id: "disc-parts",
    title: "Individual Parts",
    desc: "Engineered exhausts, intakes, and billet hardware.",
    image: "/sites/urban/discover-parts.webp",
  },
  {
    id: "disc-topaz",
    title: "Topaz PPF Wraps",
    desc: "Hospital-grade paint protection film and colour transitions.",
    image: "/sites/urban/discover-topaz.webp",
  },
  {
    id: "disc-carbon",
    title: "Carbon Fibre",
    desc: "In-house visual autoclave carbon fiber components.",
    image: "/sites/urban/discover-carbon-fibre.webp",
  },
  {
    id: "disc-paint",
    title: "Custom Paint Lab",
    desc: "OEM-grade paint booths with colour-matched perfection.",
    image: "/sites/urban/discover-paint.webp",
  },
  {
    id: "disc-interiors",
    title: "Upholstery & Interiors",
    desc: "Hand-stitched Connolly & Nappa leather re-trims.",
    image: "/sites/urban/discover-interiors.webp",
  },
];

/* =========================================================================
   VEHICLES LIST (Complete Thai Market: Euro Performance, EV, Luxury SUV & JDM)
   ========================================================================= */
export const VEHICLES: VehicleModel[] = [
  {
    id: "bmw-g82-m4",
    year: "2024",
    make: "BMW",
    model: "M4 Competition",
    submodel: "3.0L S58 Twin-Turbo Coupe",
    label: "2024 BMW M4 Competition (G82)",
    chassisCode: "G82",
  },
  {
    id: "bmw-g80-m3",
    year: "2024",
    make: "BMW",
    model: "M3 Competition",
    submodel: "S58 Twin-Turbo",
    label: "2024 BMW M3 Competition (G80)",
    chassisCode: "G80",
  },
  {
    id: "bmw-g87-m2",
    year: "2024",
    make: "BMW",
    model: "M2 Coupe",
    submodel: "3.0L S58 Twin-Turbo",
    label: "2024 BMW M2 Coupe (G87)",
    chassisCode: "G87",
  },
  {
    id: "bmw-f87-m2",
    year: "2021",
    make: "BMW",
    model: "M2 Competition",
    submodel: "S55 Twin-Turbo",
    label: "2021 BMW M2 Competition (F87)",
    chassisCode: "F87",
  },
  {
    id: "bmw-g20-330i",
    year: "2023",
    make: "BMW",
    model: "330i / M340i",
    submodel: "M Sport Sedan",
    label: "2023 BMW 3 Series (G20)",
    chassisCode: "G20",
  },
  {
    id: "bmw-g65-x5",
    year: "2024",
    make: "BMW",
    model: "X5 / X5M",
    submodel: "M Sport / Competition",
    label: "2024 BMW X5 / X5M (G05 / F95)",
    chassisCode: "G05",
  },
  {
    id: "porsche-992-carrera",
    year: "2024",
    make: "Porsche",
    model: "911 Carrera / GTS",
    submodel: "3.0L Flat-6 Twin-Turbo",
    label: "2024 Porsche 911 Carrera / GTS (992)",
    chassisCode: "992",
  },
  {
    id: "porsche-718-cayman",
    year: "2023",
    make: "Porsche",
    model: "718 Cayman / Boxster",
    submodel: "S / GTS 4.0",
    label: "2023 Porsche 718 Cayman / Boxster (982)",
    chassisCode: "982",
  },
  {
    id: "porsche-macan-gts",
    year: "2024",
    make: "Porsche",
    model: "Macan S / GTS",
    submodel: "2.9L V6 Twin-Turbo",
    label: "2024 Porsche Macan GTS (95B)",
    chassisCode: "95B",
  },
  {
    id: "amg-w205-c43",
    year: "2021",
    make: "Mercedes-AMG",
    model: "C 43 / C 63",
    submodel: "Coupe / Sedan",
    label: "2021 Mercedes-AMG C 43 / C 63 (W205)",
    chassisCode: "W205",
  },
  {
    id: "amg-w206-c43",
    year: "2024",
    make: "Mercedes-AMG",
    model: "C 43 4MATIC",
    submodel: "2.0T Hybrid",
    label: "2024 Mercedes-AMG C 43 (W206)",
    chassisCode: "W206",
  },
  {
    id: "urban-g63-amg",
    year: "2024",
    make: "Mercedes-AMG",
    model: "G 63 AMG",
    submodel: "4.0L V8 BiTurbo",
    label: "2024 Mercedes-AMG G 63 (W463A)",
    chassisCode: "W463A",
  },
  {
    id: "audi-rs3-8y",
    year: "2024",
    make: "Audi",
    model: "RS3 / S3 Sportback",
    submodel: "2.5 TFSI Quattro",
    label: "2024 Audi RS3 / S3 (8Y)",
    chassisCode: "8Y",
  },
  {
    id: "audi-rs5-b9",
    year: "2023",
    make: "Audi",
    model: "RS5 / TT RS",
    submodel: "Quattro Performance",
    label: "2023 Audi RS5 / TT RS (B9)",
    chassisCode: "B9",
  },
  {
    id: "mini-jcw-f56",
    year: "2023",
    make: "MINI",
    model: "Cooper S / JCW",
    submodel: "2.0L Turbo 3-Door",
    label: "2023 MINI Cooper S / JCW (F56)",
    chassisCode: "F56",
  },
  {
    id: "tesla-model-3",
    year: "2025",
    make: "Tesla",
    model: "Model 3 Highland / Performance",
    submodel: "Dual Motor AWD",
    label: "2025 Tesla Model 3 Highland / Performance",
    chassisCode: "M3-H",
  },
  {
    id: "tesla-model-y",
    year: "2025",
    make: "Tesla",
    model: "Model Y Performance",
    submodel: "Dual Motor AWD",
    label: "2025 Tesla Model Y Performance",
    chassisCode: "MY-P",
  },
  {
    id: "honda-civic-fl5",
    year: "2024",
    make: "Honda",
    model: "Civic Type R",
    submodel: "2.0L K20C1 VTEC Turbo",
    label: "2024 Honda Civic Type R (FL5)",
    chassisCode: "FL5",
  },
  {
    id: "honda-civic-fk8",
    year: "2021",
    make: "Honda",
    model: "Civic Type R",
    submodel: "2.0L K20C1 Turbo",
    label: "2021 Honda Civic Type R (FK8)",
    chassisCode: "FK8",
  },
  {
    id: "toyota-gr-yaris",
    year: "2024",
    make: "Toyota",
    model: "GR Yaris",
    submodel: "1.6L G16E-GTS GR-FOUR",
    label: "2024 Toyota GR Yaris (GXPA16)",
    chassisCode: "GXPA16",
  },
  {
    id: "toyota-gr-supra",
    year: "2024",
    make: "Toyota",
    model: "GR Supra 3.0",
    submodel: "B58 Inline-6 Turbo",
    label: "2024 Toyota GR Supra (A90)",
    chassisCode: "A90",
  },
  {
    id: "toyota-gr86-zn8",
    year: "2024",
    make: "Toyota",
    model: "GR86",
    submodel: "2.4L Boxer RWD",
    label: "2024 Toyota GR86 (ZN8)",
    chassisCode: "ZN8",
  },
  {
    id: "urban-defender-110",
    year: "2024",
    make: "Land Rover",
    model: "Defender 110",
    submodel: "D250 / P400",
    label: "2024 Land Rover Defender 110 (L663)",
    chassisCode: "L663",
  },
  {
    id: "bmw-g42-m240i",
    year: "2024",
    make: "BMW",
    model: "M240i xDrive Coupe",
    submodel: "3.0L B58 Turbo",
    label: "2024 BMW M240i Coupe (G42)",
    chassisCode: "G42",
  },
  {
    id: "bmw-g81-m3t",
    year: "2024",
    make: "BMW",
    model: "M3 Touring",
    submodel: "Competition M xDrive",
    label: "2024 BMW M3 Touring (G81)",
    chassisCode: "G81",
  },
  {
    id: "hyundai-ioniq-5n",
    year: "2025",
    make: "Hyundai",
    model: "IONIQ 5 N",
    submodel: "650 PS Dual Motor AWD",
    label: "2025 Hyundai IONIQ 5 N",
    chassisCode: "NE-N",
  },
  {
    id: "toyota-gr-corolla",
    year: "2024",
    make: "Toyota",
    model: "GR Corolla",
    submodel: "1.6L Turbo GR-FOUR",
    label: "2024 Toyota GR Corolla (GZEA14)",
    chassisCode: "GZEA14",
  },
  {
    id: "ferrari-f8-tributo",
    year: "2023",
    make: "Ferrari",
    model: "F8 Tributo / Spider",
    submodel: "3.9L V8 Twin-Turbo",
    label: "2023 Ferrari F8 Tributo",
    chassisCode: "F8",
  },
];

/* =========================================================================
   CATALOG ITEMS (30 Curated Ackermann Garage Parts — Suspension, Brakes, Wheels, Tires & More)
   ========================================================================= */
export const CATALOG_ITEMS: CatalogItem[] = [
  // --- 1. SUSPENSION & COILOVERS (9) ---
  {
    id: "ohlins-rt-dfv",
    sku: "ACK-OHL-DFV-001",
    name: "Öhlins Road & Track DFV Coilover System",
    category: "Shock Absorbers",
    brand: "Öhlins",
    image: "/images/products/susp-coilover-installed.jpg",
    partPrice: 118000,
    laborPrice: 5500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "bmw-f87-m2", "bmw-g20-330i", "porsche-992-carrera", "porsche-718-cayman", "honda-civic-fl5", "toyota-gr-supra", "toyota-gr86-zn8", "tesla-model-3"],
    specs: [
      "เทคโนโลยี Dual Flow Valve (DFV) นุ่มหนึบทั้งถนนจริงและสนามแข่ง",
      "ปรับความหนืดได้ 30 ระดับ พร้อมกระบอกอลูมิเนียมน้ำหนักเบา",
      "ปรับระดับความสูง -15 ถึง -35 มม. โดยไม่เสียช่วงชักสปริง",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "kw-v3-inox",
    sku: "ACK-KW-V3-002",
    name: "KW Variant 3 (V3) Inox-Line Stainless Coilovers",
    category: "Shock Absorbers",
    brand: "KW Suspension",
    image: "/images/products/susp-kw-v3.png",
    partPrice: 129000,
    laborPrice: 5500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 5,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "bmw-g20-330i", "porsche-992-carrera", "amg-w205-c43", "amg-w206-c43", "audi-rs3-8y", "mini-jcw-f56", "tesla-model-3", "tesla-model-y", "honda-civic-fl5", "toyota-gr-yaris", "toyota-gr-supra"],
    specs: [
      "แยกปรับ Rebound 16 ระดับ และ Compression 12 ระดับอิสระ",
      "กระบอกสแตนเลส Inox-Line ไม่เป็นสนิมตลอดอายุการใช้งาน",
      "ผลิตและทดสอบในเยอรมนี รองรับการใช้งานทุกวันและขับเร็ว",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "kw-clubsport-coilovers",
    sku: "ACK-KW-CS-003",
    name: "KW Clubsport 3-Way Inox-Line Coilover Kit",
    category: "Shock Absorbers",
    brand: "KW Suspension",
    image: "/sites/ind/cat-suspension.jpg",
    partPrice: 198000,
    laborPrice: 6500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g87-m2", "bmw-g80-m3", "bmw-f87-m2", "porsche-992-carrera", "porsche-718-cayman"],
    specs: [
      "แยกปรับ Rebound 16 ระดับ / Low-Speed Bump 6 / High-Speed Bump 14",
      "Top Mount อลูมิเนียม Uniball ปรับองศา Camber ได้โดยตรง",
      "ออกแบบสำหรับยาง Semi-Slick และการลงสนาม Track Day",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "kw-ddc-plug-play",
    sku: "ACK-KW-DDC-004",
    name: "KW DDC Plug & Play Electronic Damper Coilovers",
    category: "Shock Absorbers",
    brand: "KW Suspension",
    image: "/images/products/susp-kw-v3.png",
    partPrice: 159000,
    laborPrice: 6000,
    installHours: 4,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 14,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g20-330i", "porsche-992-carrera", "amg-w205-c43", "audi-rs3-8y", "audi-rs5-b9"],
    specs: [
      "เสียบปลั๊กควบคุมความแข็ง-อ่อนผ่านปุ่มโหมดขับขี่เดิมของรถ (EDC/PASM) ได้ทันที",
      "ปรับโหมด Comfort / Sport / Sport+ ในเสี้ยววินาทีโดยไม่ขึ้นไฟโชว์",
      "กระบอกสแตนเลส Inox-Line ตรงรุ่นรถยุโรป 100%",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "bilstein-b16-pss10",
    sku: "ACK-BIL-B16-005",
    name: "Bilstein B16 (PSS10) Monotube Coilover Kit",
    category: "Shock Absorbers",
    brand: "Bilstein",
    image: "/images/products/susp-bilstein-b16.jpg",
    partPrice: 98000,
    laborPrice: 5000,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 3,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g20-330i", "bmw-f87-m2", "porsche-992-carrera", "porsche-718-cayman", "amg-w205-c43", "mini-jcw-f56", "toyota-gr-supra"],
    specs: [
      "โช๊คอัพ Monotube Gas Pressure ปรับหนืด 10 ระดับจากปุ่มเดียว",
      "ปรับความสูงช่วง -30 ถึง -50 มม. ผ่านมาตรฐาน TÜV เยอรมัน",
      "ฟีลลิ่งแน่นคม คุมอาการโยนตัวในโค้งความเร็วสูงได้ดีเยี่ยม",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "neotech-monotube-coilover",
    sku: "ACK-NEO-MON-006",
    name: "NeoTech LE/VE Monotube Inverted Performance Coilovers",
    category: "Shock Absorbers",
    brand: "NeoTech",
    image: "/images/products/susp-coilover-installed.jpg",
    partPrice: 68000,
    laborPrice: 4500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["toyota-gr-yaris", "toyota-gr86-zn8", "honda-civic-fl5", "honda-civic-fk8", "tesla-model-3", "tesla-model-y", "bmw-g20-330i"],
    specs: [
      "โช๊คอัพแกนใหญ่แบบ Inverted Monotube ทนแรงบิดข้างสูง",
      "จูนวาล์วพิเศษสำหรับถนนเมืองไทย นุ่มหนึบไม่กระด้างและไม่ย้วย",
      "ปรับหนืด 18 ระดับ พร้อม Pillowball Upper Mount",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "tein-rx1-coilovers",
    sku: "ACK-TEIN-RX1-007",
    name: "Tein RX1 Full-Length Adjustable Coilovers (H.B.S.)",
    category: "Shock Absorbers",
    brand: "Tein",
    image: "/images/products/susp-tein-rx1.jpg",
    partPrice: 48500,
    laborPrice: 3500,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 5,
    leadTimeDays: 0,
    compatibleVehicles: ["honda-civic-fl5", "honda-civic-fk8", "toyota-gr-yaris", "toyota-gr86-zn8", "bmw-g20-330i", "tesla-model-3"],
    specs: [
      "ระบบ Hydraulic Bump Stopper (H.B.S.) ซับแรงกระแทกเมื่อตกหลุมแรง",
      "ปรับหนืด 16 ระดับ รองรับกล่องปรับไฟฟ้า EDFC5",
      "สไลด์กระบอกปรับสูง-ต่ำอิสระ ไม่ทำให้สปริงแข็งกระด้าง",
    ],
    warrantyMonths: 18,
    warrantyKm: 40000,
  },
  {
    id: "profender-fit-z",
    sku: "ACK-PRO-FITZ-008",
    name: "Profender Fit Z Monotube Street Coilover Kit",
    category: "Shock Absorbers",
    brand: "Profender",
    image: "/images/products/susp-bilstein-b16.jpg",
    partPrice: 34900,
    laborPrice: 3000,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 6,
    leadTimeDays: 0,
    compatibleVehicles: ["tesla-model-3", "tesla-model-y", "bmw-g20-330i", "honda-civic-fk8", "mini-jcw-f56"],
    specs: [
      "ระบบ Monotube ปรับความหนืดได้ 16 ระดับ คุ้มค่าสูงสุดสำหรับการใช้งานประจำวัน",
      "ลดอาการโยนตัวและอาการดีดของรถ EV/Sedan ได้อย่างชัดเจน",
      "รับประกันศูนย์ไทย 2 ปีเต็ม พร้อมอะไหล่ซ่อมบำรุงครบ",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "ackermann-sway-bar-kit",
    sku: "ACK-SWAY-FR-009",
    name: "Ackermann Precision Chromoly Anti-Roll Sway Bar Kit (Front + Rear)",
    category: "Shock Absorbers",
    brand: "Ackermann Engineering",
    image: "/sites/ind/brand-fallline.jpg",
    partPrice: 28500,
    laborPrice: 3500,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 6,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "tesla-model-3", "tesla-model-y", "toyota-gr-yaris", "toyota-gr86-zn8", "honda-civic-fl5"],
    specs: [
      "เหล็กกันโคลง Chromoly ขึ้นรูปเย็น ลดอาการเอียงตัวในโค้งทันที 35%",
      "ปรับความแข็งได้ 2–3 รู พร้อมบูชโพลียูรีเทนไร้เสียงดัง",
      "แนะนำติดตั้งคู่โช๊คอัพหรือช่วยเสริมความนิ่งให้รถ EV น้ำหนักเยอะ",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },

  // --- 2. BRAKE SYSTEMS (6) ---
  {
    id: "brembo-gt6-380mm",
    sku: "ACK-BRE-GT6-380",
    name: "Brembo GT6 Monoblock 6-Pot Big Brake Kit (380mm 2-Piece)",
    category: "Brakes Calipers",
    brand: "Brembo",
    image: "/images/products/brake-brembo-gt6.jpg",
    partPrice: 158000,
    laborPrice: 6500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "bmw-f87-m2", "bmw-g20-330i", "porsche-macan-gts", "amg-w205-c43", "amg-w206-c43", "audi-rs3-8y", "tesla-model-3", "tesla-model-y", "honda-civic-fl5", "toyota-gr-supra", "urban-defender-110"],
    specs: [
      "คาลิเปอร์อลูมิเนียม Monoblock 6 พอร์ต น้ำหนักเบาและแข็งแกร่งสูง",
      "จานเบรก 2 ชิ้น ขนาด 380mm Type III Slotted ระบายความร้อนรวดเร็ว",
      "รองรับล้อขอบ 19 นิ้วขึ้นไป มาพร้อมสายถักสแตนเลสและขาจับตรงรุ่น",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "brembo-gt-bm8-412mm",
    sku: "ACK-BRE-BM8-412",
    name: "Brembo GT-BM 8-Pot Monoblock SUV/Exotic Brake Kit (412mm)",
    category: "Brakes Calipers",
    brand: "Brembo",
    image: "/images/products/brake-brembo-car.jpg",
    partPrice: 225000,
    laborPrice: 7500,
    installHours: 4,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 14,
    compatibleVehicles: ["urban-g63-amg", "urban-defender-110", "bmw-g65-x5", "porsche-macan-gts"],
    specs: [
      "คาลิเปอร์ 8 พอร์ตสำหรับรถ SUV และรถแรงม้าสูงโดยเฉพาะ",
      "จานเบรกขนาดใหญ่ 412mm 2-Piece Floating รองรับล้อขอบ 21–23 นิ้ว",
      "ลดระยะเบรกและป้องกันอาการเบรกเฟดเมื่อลงเขาหรือขับความเร็วสูง",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "ap-racing-pro5000r",
    sku: "ACK-APR-9660-372",
    name: "AP Racing Pro 5000R Radi-CAL 6-Pot Track Brake Kit (372mm)",
    category: "Brakes Calipers",
    brand: "AP Racing",
    image: "/images/products/brake-brembo-detail.jpg",
    partPrice: 175000,
    laborPrice: 6500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "bmw-f87-m2", "porsche-992-carrera", "porsche-718-cayman", "toyota-gr-yaris", "toyota-gr-supra", "honda-civic-fl5"],
    specs: [
      "ดีไซน์ Radi-CAL อสมมาตรจากสนามแข่ง GT3 น้ำหนักเบาสุดขีด 2.8 กก./ข้าง",
      "จาน J-Hook 372mm ระบายความร้อนและไล่แก๊สหน้าผ้าเบรกดีเยี่ยม",
      "รองรับล้อแข่งขอบ 18 นิ้วขึ้นไป ให้ความรู้สึกแป้นเบรกคมที่สุด",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "alcon-rc6-monobloc",
    sku: "ACK-ALC-RC6-380",
    name: "Alcon RC6 Forged Monobloc 6-Pot Big Brake Kit (380mm)",
    category: "Brakes Calipers",
    brand: "Alcon",
    image: "/images/products/brake-brembo-gt6.jpg",
    partPrice: 149000,
    laborPrice: 6000,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g20-330i", "amg-w205-c43", "amg-w206-c43", "audi-rs3-8y", "audi-rs5-b9", "tesla-model-3"],
    specs: [
      "ผลิตในอังกฤษด้วยมาตรฐานมอเตอร์สปอร์ต WRC / Formula E",
      "ลูกสูบ 6 พอร์ตเรียงขนาดเพื่อการสึกหรอของผ้าเบรกที่สม่ำเสมอ",
      "จาน Crescent Groove 380mm ลดเสียงหอนและให้ความนุ่มนวลในการขับในเมือง",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "endless-mono6-forged",
    sku: "ACK-END-M6-370",
    name: "Endless MONO6TA Racing Forged 6-Pot Brake System",
    category: "Brakes Calipers",
    brand: "Endless",
    image: "/images/products/brake-brembo-detail.jpg",
    partPrice: 248000,
    laborPrice: 7000,
    installHours: 4,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 21,
    compatibleVehicles: ["honda-civic-fl5", "honda-civic-fk8", "toyota-gr-yaris", "toyota-gr-supra", "toyota-gr86-zn8", "porsche-992-carrera", "bmw-g82-m4"],
    specs: [
      "คาลิเปอร์ Forged ขึ้นรูปจากก้อนอลูมิเนียมชิ้นเดียว Made in Japan",
      "สีน้ำเงิน Racing Anodized / Hard Alumite เอกลักษณ์ Endless",
      "มาพร้อมจาน E-Slit 2 ชิ้นและผ้าเบรก MX72 Plus ทนความร้อนสูง",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "mmx-carbon-ceramic-brakes",
    sku: "ACK-MMX-CCB-400",
    name: "MMX / Ceramic 400mm Carbon Ceramic Brake System (6-Pot)",
    category: "Brakes Calipers",
    brand: "MMX Performance",
    image: "/sites/ind/cat-brakes.jpg",
    partPrice: 385000,
    laborPrice: 7500,
    installHours: 4,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 14,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g87-m2", "bmw-g80-m3", "porsche-992-carrera", "tesla-model-3", "tesla-model-y", "urban-g63-amg"],
    specs: [
      "จานคาร์บอนเซรามิก 400mm หน้า / 380mm หลัง ลดน้ำหนักใต้สปริง 22 กก.",
      "ทนความร้อนสูงกว่า 1,000°C เบรกไม่เฟดและไร้ฝุ่นดำติดล้อ",
      "รองรับล้อขอบ 20 นิ้วขึ้นไป",
    ],
    warrantyMonths: 36,
    warrantyKm: 80000,
  },

  // --- 3. FORGED & PERFORMANCE WHEELS (8 — PRICE PER WHEEL, DEFAULT QTY 4) ---
  {
    id: "bbs-fir-evo-g87",
    sku: "ACK-BBS-FIR-20",
    name: "BBS FI-R Evo Monobloc Forged Wheel (19\" / 20\")",
    category: "Wheels",
    brand: "BBS Motorsport",
    image: "/images/products/wheel-bbs-fir.jpg",
    partPrice: 77500,
    laborPrice: 2500,
    installHours: 2,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 10,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g87-m2", "bmw-g80-m3", "porsche-992-carrera", "porsche-718-cayman", "toyota-gr-supra"],
    specs: [
      "ล้อฟอร์จเจาะก้านลดน้ำหนักระดับ GT3 น้ำหนักเฉลี่ยเพียง 8.2 กก./วง",
      "ขนาด 19x9.5 ET15 / 20x10.5 ET15 (5x112 & 5x130)",
      "ผ่านระยะเคลียร์ชุดเบรกคาร์บอนเซรามิก 400mm โดยไม่ต้องรองสเปเซอร์",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "bbs-lm-forged",
    sku: "ACK-BBS-LM-19",
    name: "BBS LM 2-Piece Die-Forged Aluminum Wheel (19\" / 20\")",
    category: "Wheels",
    brand: "BBS Japan",
    image: "/images/products/wheel-bbs-lm.jpg",
    partPrice: 54000,
    laborPrice: 2500,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 8,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-f87-m2", "bmw-g20-330i", "porsche-992-carrera", "porsche-718-cayman", "amg-w205-c43", "audi-rs5-b9", "toyota-gr-supra"],
    specs: [
      "ล้อฟอร์จ 2 ชิ้นระดับตำนาน Made in Japan แข็งแกร่งและคลาสสิก",
      "เลือกสี Diamond Silver / Diamond Black พร้อมขอบ Diamond Cut",
      "คำนวณ Offset ตรงซุ้มล้อโดยไม่ต้องพับซุ้ม",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "rays-te37-ultra",
    sku: "ACK-RAYS-TE37-19",
    name: "RAYS Volk Racing TE37 Ultra M-Spec Forged (18\" / 19\")",
    category: "Wheels",
    brand: "RAYS",
    image: "/images/products/wheel-rays-te37.jpg",
    partPrice: 36500,
    laborPrice: 2000,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 12,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-f87-m2", "honda-civic-fl5", "honda-civic-fk8", "toyota-gr-yaris", "toyota-gr-supra", "toyota-gr86-zn8", "porsche-718-cayman", "tesla-model-3"],
    specs: [
      "Mold-Form Forged 1-Piece น้ำหนักเบาและทนแรงบิดสูง",
      "สเปก 18x9.5 ET38 / 19x9.5 ET22 รองรับ 5x120, 5x112 และ 5x114.3",
      "เคลียร์เบรก Brembo 6-Pot ได้สบาย ลดน้ำหนักใต้สปริงชัดเจน",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "rays-ce28n-plus",
    sku: "ACK-RAYS-CE28-18",
    name: "RAYS Volk Racing CE28N-Plus 10-Spoke Forged (18\")",
    category: "Wheels",
    brand: "RAYS",
    image: "/images/products/wheel-rays-te37.jpg",
    partPrice: 34500,
    laborPrice: 2000,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 8,
    leadTimeDays: 0,
    compatibleVehicles: ["honda-civic-fl5", "honda-civic-fk8", "toyota-gr-yaris", "toyota-gr86-zn8", "mini-jcw-f56"],
    specs: [
      "หนึ่งในล้อฟอร์จ 10 ก้านที่เบาและแข็งแกร่งที่สุดจาก RAYS Japan",
      "อัปเกรดโครงสร้างด้านในให้ผ่านเบรกใหญ่สมัยใหม่ได้ดีขึ้น",
      "สี Diamond Dark Gunmetal / Shining Bronze Metal",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "vossen-hf5-forged",
    sku: "ACK-VOS-HF5-20",
    name: "Vossen HF-5 Hybrid Forged Deep Concave Wheel (20\" / 22\")",
    category: "Wheels",
    brand: "Vossen",
    image: "/images/products/wheel-enkei-gtc02.jpg",
    partPrice: 29500,
    laborPrice: 2000,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 8,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g65-x5", "amg-w205-c43", "amg-w206-c43", "urban-g63-amg", "urban-defender-110", "porsche-macan-gts", "audi-rs3-8y", "tesla-model-3", "tesla-model-y"],
    specs: [
      "ลาย Y-Spoke 5 ก้านคู่แบบ Deep Concave สั่งตัด PCD และ Offset เฉพาะรุ่น",
      "ผลิตด้วยกระบวนการ Hybrid Forged น้ำหนักเบาและรองรับน้ำหนักรถ SUV/EV",
      "สี Satin Black / Matte Gunmetal / Gloss Black",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "bc-forged-kl01",
    sku: "ACK-BCF-KL01-20",
    name: "BC Forged KL01 Custom Monoblock Forged Wheel (19\"–22\")",
    category: "Wheels",
    brand: "BC Forged",
    image: "/images/products/wheel-enkei-pf05.jpg",
    partPrice: 35000,
    laborPrice: 2000,
    installHours: 2,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 14,
    compatibleVehicles: ["ALL"],
    specs: [
      "สั่งตัดสเปก Offset (ET) และ Center Bore ตรงรุ่นระดับมิลลิเมตร (Flush Fitment)",
      "อลูมิเนียม Forged 6061-T6 เกรดอากาศยาน รองรับ Big Brake ทุกขนาด",
      "เลือกสีได้กว่า 20 เฉดสี เช่น Brushed Dark Black, Royal Gold, Brushed Clear",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "enkei-rpf1-18",
    sku: "ACK-ENK-RPF1-18",
    name: "Enkei RPF1 MAT Flow-Formed Lightweight Wheel (18\")",
    category: "Wheels",
    brand: "Enkei",
    image: "/images/products/wheel-enkei-rpf1.jpg",
    partPrice: 14500,
    laborPrice: 1500,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 16,
    leadTimeDays: 0,
    compatibleVehicles: ["honda-civic-fl5", "honda-civic-fk8", "toyota-gr-yaris", "toyota-gr86-zn8", "mini-jcw-f56"],
    specs: [
      "เทคโนโลยี MAT Process จาก F1 น้ำหนักเบาเพียง 7.9 กก./วง",
      "ขนาด 18x9.5 ET38 (5x114.3 / 5x120) สี Silver / SBC / Matte Black",
      "คุ้มค่าที่สุดสำหรับสาย Track Day และ Street Performance",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "enkei-gtc02-19",
    sku: "ACK-ENK-GTC02-19",
    name: "Enkei GTC02 Racing Split 6-Spoke MAT Wheel (18\" / 19\")",
    category: "Wheels",
    brand: "Enkei",
    image: "/images/products/wheel-enkei-gtc02.jpg",
    partPrice: 18500,
    laborPrice: 1500,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 12,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g20-330i", "audi-rs3-8y", "honda-civic-fl5", "toyota-gr-yaris", "toyota-gr-supra", "tesla-model-3"],
    specs: [
      "พัฒนาจากล้อแข่ง Super GT ก้านตัว Y ระบายความร้อนเบรกได้ดีเยี่ยม",
      "ผ่านมาตรฐาน Spec-E ที่เข้มงวดกว่ามาตรฐาน JWL ทั่วไป",
      "สี Hyper Silver / Matte Black พร้อมสเปก 5x112 และ 5x114.3",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },

  // --- 4. PERFORMANCE TIRES (3 — PRICE PER TIRE, DEFAULT QTY 4) ---
  {
    id: "michelin-ps5-tire",
    sku: "ACK-MIC-PS5-19",
    name: "Michelin Pilot Sport 5 (PS5) Ultra High Performance Tire",
    category: "Tires",
    brand: "Michelin",
    image: "/images/products/tire-michelin-ps5.webp",
    partPrice: 9800,
    laborPrice: 1200,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 24,
    leadTimeDays: 0,
    compatibleVehicles: ["ALL"],
    specs: [
      "ยางสมรรถนะสูงยึดเกาะเยี่ยมทั้งถนนแห้งและถนนเปียกในเมืองไทย",
      "มีขนาดยอดนิยม 235/40R18, 245/35R19, 265/35R19, 275/35R19",
      "แก้มยาง Premium Touch กำมะหยี่สีดำสนิท พร้อมยางใหม่ปีล่าสุด",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "michelin-ps4s-tire",
    sku: "ACK-MIC-PS4S-20",
    name: "Michelin Pilot Sport 4S (PS4S) Max Performance Summer Tire",
    category: "Tires",
    brand: "Michelin",
    image: "/images/products/tire-installed-car.jpg",
    partPrice: 13900,
    laborPrice: 1200,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 20,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "porsche-992-carrera", "porsche-718-cayman", "amg-w205-c43", "amg-w206-c43", "audi-rs3-8y", "tesla-model-3", "tesla-model-y", "toyota-gr-supra", "honda-civic-fl5"],
    specs: [
      "สูตรเนื้อยาง Bi-Compound ระดับรถสปอร์ต OEM ของ BMW M และ Porsche",
      "ตอบสนองพวงมาลัยคมกริบ ระยะเบรกสั้นทั้งแห้งและเปียก",
      "รองรับขนาด 19\"–21\" พร้อมบริการถอด-ใส่และถ่วงล้อด้วยเครื่องมาตรฐาน",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "michelin-cup2-connect",
    sku: "ACK-MIC-CUP2-20",
    name: "Michelin Pilot Sport Cup 2 Connect Semi-Slick Track Tire",
    category: "Tires",
    brand: "Michelin",
    image: "/images/products/tire-racing-wheel.jpg",
    partPrice: 18500,
    laborPrice: 1200,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 12,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "porsche-992-carrera", "porsche-718-cayman", "toyota-gr-yaris", "honda-civic-fl5"],
    specs: [
      "ยางกึ่งสลิคที่ขับถนนได้และทำเวลาสนามแข่งได้อย่างสม่ำเสมอ",
      "โครงสร้างไหล่ยางเสริมความแกร่งรับแรง G ในโค้งหนัก",
      "แนะนำจับคู่กับโช๊คอัพ KW Clubsport หรือ Öhlins DFV",
    ],
    warrantyMonths: 18,
    warrantyKm: 25000,
  },

  // --- 5. SECONDARY CATALOG (EXHAUST, CARBON AERO & INTAKE) ---
  {
    id: "akrapovic-titanium-exhaust",
    sku: "ACK-AKR-TI-G82",
    name: "Akrapovič Slip-On Line Titanium Exhaust System (Carbon Tips)",
    category: "Exhaust",
    brand: "Akrapovič",
    image: "/sites/ind/cat-exhaust.jpg",
    partPrice: 245000,
    laborPrice: 5000,
    installHours: 3,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 14,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "porsche-992-carrera", "toyota-gr-supra", "audi-rs3-8y"],
    specs: [
      "ไทเทเนียมเกรดสูงน้ำหนักเบากว่าท่อเดิมถึง 35% ผ่านมาตรฐาน ECE",
      "ปลายท่อคาร์บอนไฟเบอร์งานประณีตพร้อมระบบวาล์วเปิด-ปิดเสียง",
      "เสียงทุ้มคมเอกลักษณ์ Akrapovič ไม่ดังก้องในห้องโดยสาร",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "eisenmann-g87-exhaust",
    sku: "ACK-ESM-G87-EXH",
    name: "Eisenmann Valvetronic Stainless Exhaust System",
    category: "Exhaust",
    brand: "Eisenmann",
    image: "/sites/ind/cat-exhaust.jpg",
    partPrice: 185000,
    laborPrice: 4500,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g87-m2", "bmw-g80-m3", "bmw-g20-330i"],
    specs: [
      "สแตนเลส T304 Handcrafted in Germany",
      "ปลายท่อคาร์บอน 110mm 4 ท่อ ควบคุมวาล์วผ่านปุ่มเดิมของรถ",
      "โทนเสียงสปอร์ตแน่น ติดตั้งแบบ Bolt-on ไม่ต้องตัดต่อ",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "eventuri-g87-intake",
    sku: "ACK-EVN-G87-INT",
    name: "Eventuri Carbon Fiber Cold Air Intake System",
    category: "Exterior",
    brand: "Eventuri",
    image: "/sites/ind/cat-performance.jpg",
    partPrice: 78000,
    laborPrice: 3500,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 3,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g87-m2", "bmw-g80-m3", "honda-civic-fl5", "toyota-gr-yaris", "toyota-gr-supra", "audi-rs3-8y"],
    specs: [
      "Patent Venturi Carbon Housing เพิ่มการไหลเวียนอากาศและลดอุณหภูมิไอดี",
      "คาร์บอนไฟเบอร์ Pre-Preg เงางามทนความร้อนสูง",
      "ติดตั้งแบบ Direct Bolt-on พร้อมเสียงดูดอากาศสปอร์ตคมชัด",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "dry-carbon-aero-lip-kit",
    sku: "ACK-CARB-AERO-01",
    name: "Autoclave Dry Carbon Front Splitter & Rear Diffuser Aero Package",
    category: "Exterior",
    brand: "Ackermann Aero",
    image: "/sites/ind/cat-exterior.jpg",
    partPrice: 89000,
    laborPrice: 4500,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 3,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "tesla-model-3", "tesla-model-y", "toyota-gr-yaris", "toyota-gr-supra", "porsche-992-carrera"],
    specs: [
      "Pre-Preg Dry Carbon 2x2 Weave เคลือบ UV Gloss ทนแดดเมืองไทยไม่เหลือง",
      "ออกแบบด้วยหลัก CFD เพิ่มแรงกด (Downforce) ที่ความเร็วสูง",
      "ยึดจุดน็อตโรงงาน ฟิตเม้นท์แนบสนิทไม่ต้องเจาะตัวถัง",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },

  // --- EXTENDED MULTI-BRAND CATALOG (G-FORCE + AUTOBAHN MARKET COVERAGE -> 54 TOTAL ITEMS) ---
  {
    id: "kw-has-lowering-springs",
    sku: "ACK-KW-HAS-010",
    name: "KW H.A.S. Height Adjustable Lowering Spring Kit (EDC / PASM Ready)",
    category: "Shock Absorbers",
    brand: "KW Suspension",
    image: "/images/products/susp-kw-v3.png",
    partPrice: 46500,
    laborPrice: 4000,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 5,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g81-m3t", "bmw-g87-m2", "porsche-992-carrera", "ferrari-f8-tributo", "audi-rs3-8y", "amg-w206-c43"],
    specs: [
      "สปริงปรับเกลียวใช้คู่โช๊คไฟฟ้าเดิมโรงงาน รักษาปุ่มปรับโหมดได้ 100%",
      "ปรับความสูงได้ละเอียด -10 ถึง -30 มม. ฟีลลิ่งใกล้เคียงเดิมแต่มั่นคงขึ้น",
      "ผ่านมาตรฐาน TÜV เยอรมัน พร้อมยางกันฝุ่นและ Bump Stop ตรงรุ่น",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "eibach-pro-kit-springs",
    sku: "ACK-EIB-PRO-011",
    name: "Eibach Pro-Kit Progressive Performance Lowering Springs",
    category: "Shock Absorbers",
    brand: "Eibach",
    image: "/images/products/susp-bilstein-b16.jpg",
    partPrice: 18500,
    laborPrice: 3000,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 8,
    leadTimeDays: 0,
    compatibleVehicles: ["ALL"],
    specs: [
      "สปริง Progressive Rate นุ่มนวลในความเร็วต่ำและหนึบขึ้นเมื่อเข้าโค้ง",
      "ลดความสูงศูนย์ถ่วง -20 ถึง -25 มม. ไม่ติดลูกระนาดในเมือง",
      "ผลิตในเยอรมนี รองรับโช๊คอัพเดิมและ Bilstein B6/B8",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "cusco-street-zero-a",
    sku: "ACK-CUS-SZA-012",
    name: "Cusco Street Zero A 40-Way Adjustable Coilover System",
    category: "Shock Absorbers",
    brand: "Cusco",
    image: "/images/products/susp-tein-rx1.jpg",
    partPrice: 54000,
    laborPrice: 3500,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["toyota-gr-yaris", "toyota-gr-corolla", "toyota-gr86-zn8", "honda-civic-fl5", "honda-civic-fk8"],
    specs: [
      "ปรับความหนืดได้ละเอียดถึง 40 ระดับ รองรับชุดปรับไฟฟ้า e-con2",
      "สไลด์กระบอก Full-Tap ปรับความสูงได้โดยไม่เปลี่ยนค่าพรีโหลดสปริง",
      "Made in Japan สีฟ้าเอกลักษณ์ Cusco แข็งแรงทนทาน",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "cusco-strut-power-brace",
    sku: "ACK-CUS-BRC-013",
    name: "Cusco Type OS Front Strut Bar & Underbody Power Brace Kit",
    category: "Shock Absorbers",
    brand: "Cusco",
    image: "/sites/ind/brand-fallline.jpg",
    partPrice: 16800,
    laborPrice: 1500,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 7,
    leadTimeDays: 0,
    compatibleVehicles: ["toyota-gr-yaris", "toyota-gr-corolla", "toyota-gr86-zn8", "toyota-gr-supra", "honda-civic-fl5", "tesla-model-3", "tesla-model-y"],
    specs: [
      "เพิ่มความแข็งเกร็งของตัวถัง ลดอาการบิดตัวเวลาเปลี่ยนเลนกะทันหัน",
      "ค้ำโช๊คอลูมิเนียมวงรี Type OS น้ำหนักเบา ยึดตรงจุดน็อตเดิม",
      "ช่วยให้การตอบสนองของพวงมาลัยและช่วงล่างคมขึ้นทันที",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "fallline-monoball-arms",
    sku: "ACK-FLM-MONO-014",
    name: "Fall-Line Motorsports Billet Monoball Front Thrust Arm Kit",
    category: "Shock Absorbers",
    brand: "Fall-Line Motorsports",
    image: "/sites/ind/brand-fallline.jpg",
    partPrice: 32500,
    laborPrice: 3000,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g81-m3t", "bmw-g87-m2", "bmw-f87-m2", "bmw-g42-m240i"],
    specs: [
      "เปลี่ยนบูชยางเดิมเป็นลูกปืน Monoball ปิดซีลเกรด Motorsport",
      "ขจัดอาการพวงมาลัยสั่นและหน้าวอกแวกขณะเบรกหนักบนความเร็วสูง",
      "CNC 6061-T6 อลูมิเนียมตรงรุ่น BMW M โดยไม่เพิ่มเสียงดังในห้องโดยสาร",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "bonoss-forged-spacers",
    sku: "ACK-BON-SPC-015",
    name: "Bonoss Forged 7075-T6 Active Cooling Hubcentric Wheel Spacers (Set)",
    category: "Shock Absorbers",
    brand: "Bonoss",
    image: "/images/products/wheel-enkei-pf07.jpg",
    partPrice: 12900,
    laborPrice: 1000,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 14,
    leadTimeDays: 0,
    compatibleVehicles: ["ALL"],
    specs: [
      "อลูมิเนียม Forged 7075-T6 พร้อมร่องระบายความร้อน Active Cooling",
      "มีขนาด 10mm / 12mm / 15mm / 20mm พร้อมน็อตล้อเกรด 12.9 ตรงรุ่น",
      "จัดทรงล้อให้ Flush เสมอซุ้มอย่างปลอดภัย ไม่มีอาการพวงมาลัยสั่น",
    ],
    warrantyMonths: 60,
    warrantyKm: 100000,
  },
  {
    id: "neotech-evor-ceramic",
    sku: "ACK-NEO-EVOR-400",
    name: "NeoTech EVO R Carbon Ceramic Big Brake System (6-Pot / 400mm)",
    category: "Brakes Calipers",
    brand: "NeoTech",
    image: "/sites/ind/cat-brakes.jpg",
    partPrice: 289000,
    laborPrice: 7000,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["tesla-model-3", "tesla-model-y", "bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "hyundai-ioniq-5n", "porsche-992-carrera"],
    specs: [
      "ชุดเบรกจาน Carbon Ceramic สำหรับรถ EV และรถแรงม้าสูงโดยเฉพาะ",
      "คาลิเปอร์ Forged 6 พอร์ต + รองรับเบรกมือไฟฟ้าแยกอิสระ (EPB) สมบูรณ์แบบ",
      "น้ำหนักเบากว่าจานเหล็กกว่า 50% ไร้ฝุ่นเบรกและทนความร้อนสูงสุด",
    ],
    warrantyMonths: 36,
    warrantyKm: 80000,
  },
  {
    id: "neotech-nf6s-brake",
    sku: "ACK-NEO-NF6S-380",
    name: "NeoTech NF6S Forged 6-Pot Street & Track Brake Kit (380mm)",
    category: "Brakes Calipers",
    brand: "NeoTech",
    image: "/images/products/brake-brembo-gt6.jpg",
    partPrice: 112000,
    laborPrice: 5500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["tesla-model-3", "tesla-model-y", "honda-civic-fl5", "toyota-gr-yaris", "toyota-gr-corolla", "bmw-g20-330i", "bmw-g42-m240i"],
    specs: [
      "คาลิเปอร์ Forged 6 พอร์ตน้ำหนักเบาพร้อมจาน 2 ชิ้นขนาด 380mm",
      "สั่งทำสีคาลิเปอร์ได้หลากหลาย (Red, Yellow, Acid Green, Silver, Black)",
      "ฟีลลิ่งแป้นเบรกนุ่มเนียน ไล่น้ำหนักเท้าได้ละเอียดทั้งในเมืองและทางด่วน",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "endless-mx72-plus-pads",
    sku: "ACK-END-MX72P-01",
    name: "Endless MX72 Plus Ceramic Carbon Performance Brake Pads (Front + Rear)",
    category: "Brakes Calipers",
    brand: "Endless",
    image: "/images/products/brake-brembo-detail.jpg",
    partPrice: 22500,
    laborPrice: 1800,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 10,
    leadTimeDays: 0,
    compatibleVehicles: ["ALL"],
    specs: [
      "ผ้าเบรกเกรด Ceramic Carbon ทนความร้อน 50–750°C เอาอยู่ทั้งถนนและ Track Day",
      "จับไวตั้งแต่เบรกเย็น ไม่กินจาน และเสียงรบกวนต่ำกว่าผ้าเบรกสนามทั่วไป",
      "มีตรงรุ่นสำหรับคาลิเปอร์ OEM BMW M, Porsche, AMG, Brembo และ Civic Type R",
    ],
    warrantyMonths: 12,
    warrantyKm: 20000,
  },
  {
    id: "goodridge-braided-lines",
    sku: "ACK-GDR-LINE-01",
    name: "Goodridge Stainless Steel Braided Brake Line Kit + RBF660 Fluid",
    category: "Brakes Calipers",
    brand: "Goodridge",
    image: "/images/products/brake-brembo-detail.jpg",
    partPrice: 9500,
    laborPrice: 2200,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 12,
    leadTimeDays: 0,
    compatibleVehicles: ["ALL"],
    specs: [
      "สายถักสแตนเลสลดอาการสายบวมเมื่อเบรกหนัก แป้นเบรกกระชับคงที่",
      "มาพร้อมน้ำมันเบรก Motul RBF660 จุดเดือดสูง 328°C",
      "ผ่านมาตรฐานความปลอดภัย TÜV / DOT ติดตั้งตรงรุ่นทุกยี่ห้อ",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "brixton-forged-pf5r",
    sku: "ACK-BRX-PF5R-20",
    name: "Brixton Forged PF5-R 1-Piece Circuit Spec Forged Wheel (20\" / 21\")",
    category: "Wheels",
    brand: "Brixton Forged",
    image: "/images/products/wheel-bbs-fir.jpg",
    partPrice: 68000,
    laborPrice: 2500,
    installHours: 2,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 21,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g81-m3t", "porsche-992-carrera", "ferrari-f8-tributo", "amg-w206-c43", "audi-rs5-b9"],
    specs: [
      "ล้อฟอร์จสหรัฐอเมริกา 6061-T6 ออกแบบด้วย FEA เพื่อลดน้ำหนักหมุนสูงสุด",
      "สเปก Custom Offset ตรงซุ้มและผ่านคาลิเปอร์คาร์บอนเซรามิกทุกรุ่น",
      "สี Firecracker Black / Brushed Olympic Bronze / Raw Polished",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "hre-p101sc-forged",
    sku: "ACK-HRE-P101SC-20",
    name: "HRE P101SC Monoblok Forged Performance Wheel (20\" / 21\")",
    category: "Wheels",
    brand: "HRE Wheels",
    image: "/images/products/wheel-bbs-lm.jpg",
    partPrice: 92000,
    laborPrice: 2500,
    installHours: 2,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 21,
    compatibleVehicles: ["porsche-992-carrera", "ferrari-f8-tributo", "bmw-g82-m4", "bmw-g80-m3", "urban-g63-amg"],
    specs: [
      "ล้อฟอร์จ Monoblok ระดับเรือธงจากแคลิฟอร์เนีย เจาะก้าน I-Beam ลดน้ำหนัก",
      "รองรับ Centerlock Porsche / Ferrari และ 5-Lug BMW M / AMG",
      "รับประกันโครงสร้างตลอดอายุการใช้งานตามมาตรฐาน HRE USA",
    ],
    warrantyMonths: 60,
    warrantyKm: 100000,
  },
  {
    id: "vorsteiner-vff103",
    sku: "ACK-VOR-103-19",
    name: "Vorsteiner V-FF 103 Carbon Graphite Flow-Forged Wheel (19\" / 20\")",
    category: "Wheels",
    brand: "Vorsteiner",
    image: "/images/products/wheel-enkei-gtc02.jpg",
    partPrice: 26500,
    laborPrice: 2000,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 12,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g20-330i", "bmw-g42-m240i", "amg-w205-c43", "amg-w206-c43", "audi-rs3-8y", "tesla-model-3", "tesla-model-y"],
    specs: [
      "ลาย Y-Spoke 5 ก้านยอดนิยมของรถยุโรปและ Tesla น้ำหนักเบาและแข็งแกร่ง",
      "สี Carbon Graphite / Mystic Black พร้อมสเปก Flush ตรงรุ่นไม่ต้องใส่สเปเซอร์",
      "ผ่านมาตรฐานรับน้ำหนัก TUV สำหรับรถยุโรปและ EV",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "rays-57dr-gramlights",
    sku: "ACK-RAYS-57DR-18",
    name: "RAYS Gram Lights 57DR 6-Spoke Sport Wheel (18\")",
    category: "Wheels",
    brand: "RAYS",
    image: "/images/products/wheel-enkei-pf05.jpg",
    partPrice: 17500,
    laborPrice: 1500,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 16,
    leadTimeDays: 0,
    compatibleVehicles: ["toyota-gr-yaris", "toyota-gr-corolla", "toyota-gr86-zn8", "honda-civic-fl5", "honda-civic-fk8", "mini-jcw-f56"],
    specs: [
      "ล้อ 6 ก้านดีไซน์ Concave ดุดัน Made in Japan น้ำหนักเบาและคุ้มค่า",
      "ขนาด 18x9.5 ET38 สี Semi Gloss Black / Gunblue II",
      "รองรับการใช้งานสายถนนและสนามแข่งได้อย่างมั่นใจ",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "enkei-nt03rr-18",
    sku: "ACK-ENK-NT03-18",
    name: "Enkei NT03RR MAT Racing Perimeter Brace Wheel (18\")",
    category: "Wheels",
    brand: "Enkei",
    image: "/images/products/wheel-enkei-nt03rr.jpg",
    partPrice: 16500,
    laborPrice: 1500,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 12,
    leadTimeDays: 0,
    compatibleVehicles: ["toyota-gr-yaris", "toyota-gr-corolla", "toyota-gr86-zn8", "honda-civic-fl5", "honda-civic-fk8"],
    specs: [
      "วงแหวนเสริมความแข็งแรงรอบก้านช่วยต้านการบิดตัวขณะเข้าโค้งแรง G สูง",
      "มีหลาย Face Concave (F/M/R) ให้เลือกตามสเปกเบรกและซุ้มล้อ",
      "สี Matte Dark Gunmetal / Matte Sparkle Silver",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "bridgestone-re71rs",
    sku: "ACK-BRI-RE71RS-18",
    name: "Bridgestone Potenza RE-71RS Extreme Street & Track Tire (TW200)",
    category: "Tires",
    brand: "Bridgestone",
    image: "/images/products/tire-racing-wheel.jpg",
    partPrice: 11900,
    laborPrice: 1200,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 16,
    leadTimeDays: 0,
    compatibleVehicles: ["toyota-gr-yaris", "toyota-gr-corolla", "toyota-gr86-zn8", "honda-civic-fl5", "honda-civic-fk8", "bmw-f87-m2", "porsche-718-cayman"],
    specs: [
      "ยาง Treadwear 200 ตัวท็อปสำหรับสาย Time Attack และ Track Day",
      "ดอกยางอสมมาตรหน้าสัมผัสมหาศาล ยึดเกาะเฉียบคมตั้งแต่อุณหภูมิต่ำ",
      "ขนาด 255/35R18, 265/35R18, 265/35R19",
    ],
    warrantyMonths: 18,
    warrantyKm: 25000,
  },
  {
    id: "pirelli-pzero-pz4",
    sku: "ACK-PIR-PZ4-20",
    name: "Pirelli P Zero (PZ4) Luxury & Supercar Performance Tire",
    category: "Tires",
    brand: "Pirelli",
    image: "/images/products/tire-michelin-ps5.webp",
    partPrice: 14500,
    laborPrice: 1200,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 16,
    leadTimeDays: 0,
    compatibleVehicles: ["porsche-992-carrera", "ferrari-f8-tributo", "bmw-g82-m4", "bmw-g80-m3", "urban-g63-amg", "urban-defender-110", "tesla-model-3", "tesla-model-y"],
    specs: [
      "ยาง OEM มาตรฐาน Porsche (N-Spec), Ferrari, BMW (Star) และ Tesla (PNCS ซับเสียง)",
      "เงียบ นุ่มนวล แต่ควบคุมรถที่ความเร็วสูงได้นิ่งมาก",
      "มีรุ่น PNCS โฟมซับเสียงในยางสำหรับรถยนต์ไฟฟ้าโดยเฉพาะ",
    ],
    warrantyMonths: 24,
    warrantyKm: 40000,
  },
  {
    id: "adro-carbon-aero-kit",
    sku: "ACK-ADR-CF-KIT",
    name: "ADRO Pre-Preg Carbon Fiber CFD Aerodynamic Kit (Lip + Skirts + Diffuser)",
    category: "Exterior",
    brand: "ADRO",
    image: "/sites/ind/cat-exterior.jpg",
    partPrice: 165000,
    laborPrice: 7500,
    installHours: 5,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "bmw-g42-m240i", "tesla-model-3", "tesla-model-y", "toyota-gr-yaris", "toyota-gr-supra", "toyota-gr86-zn8", "hyundai-ioniq-5n", "porsche-992-carrera"],
    specs: [
      "ออกแบบด้วยหลัก CFD (Computational Fluid Dynamics) เพิ่ม Downforce จริง",
      "คาร์บอนไฟเบอร์ Pre-Preg Autoclave น้ำหนักเบาและเข้ารูประดับ OEM",
      "ยึดจุดเดิมโรงงาน ไม่ตัดเจาะตัวถัง พร้อมเคลือบกัน UV หนาพิเศษ",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "adro-swan-neck-wing",
    sku: "ACK-ADR-SWAN-WING",
    name: "ADRO Carbon Fiber AT-R Swan Neck Rear Wing",
    category: "Exterior",
    brand: "ADRO",
    image: "/sites/ind/cat-exterior.jpg",
    partPrice: 128000,
    laborPrice: 5500,
    installHours: 4,
    stockStatus: "PRE_ORDER",
    stockQty: 0,
    leadTimeDays: 14,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g87-m2", "toyota-gr-yaris", "toyota-gr-supra", "toyota-gr86-zn8", "honda-civic-fl5"],
    specs: [
      "ปีกหลังทรง Swan Neck ขาจับ CNC อลูมิเนียมอโนไดซ์สีดำเกรดสนามแข่ง",
      "สร้างแรงกดท้ายรถเพิ่มขึ้นกว่า 100 กก. ที่ความเร็วสูง",
      "ปรับองศาปีกได้ตามการใช้งานทั้ง Street และ Circuit",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "tneer-titanium-exhaust",
    sku: "ACK-TNR-TI-EXH",
    name: "TNEER Full Titanium Valvetronic Cat-Back Exhaust System",
    category: "Exhaust",
    brand: "TNEER",
    image: "/sites/ind/cat-exhaust.jpg",
    partPrice: 138000,
    laborPrice: 4500,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "honda-civic-fl5", "toyota-gr-yaris", "toyota-gr-supra", "porsche-718-cayman"],
    specs: [
      "ท่อไทเทเนียมแท้ทั้งเส้นน้ำหนักเบา รอยเชื่อม TIG สวยคมระดับโชว์",
      "ระบบวาล์วเปิด-ปิดเสียงพร้อมรีโมทและเชื่อมต่อโหมดขับขี่เดิม",
      "เสียงใสทุ้มคมสไตล์รถแข่ง ไม่มีเสียงหึ่งรบกวนขณะขับใช้งานปกติ",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "infinity-design-intake",
    sku: "ACK-INF-CF-INT",
    name: "Infinity Design Autoclave Carbon Intake & Charge Pipe System",
    category: "Performance",
    brand: "Infinity Design",
    image: "/sites/ind/cat-performance.jpg",
    partPrice: 82000,
    laborPrice: 3500,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 2,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "bmw-f87-m2", "porsche-992-carrera"],
    specs: [
      "งานคาร์บอนไฟเบอร์ชิ้นเดียวไร้รอยต่อ เพิ่มปริมาณอากาศเข้าเทอร์โบอย่างต่อเนื่อง",
      "ออกแบบห้องกรองปิดสนิทกันความร้อนจากห้องเครื่อง ลดอุณหภูมิ IAT ชัดเจน",
      "เพิ่มแรงม้า +15 ถึง +22 HP บนไดโน่โดยไม่ต้องจูนกล่อง",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "csf-intercooler-package",
    sku: "ACK-CSF-COOL-01",
    name: "CSF High-Performance Billet Charge Cooler & Heat Exchanger Package",
    category: "Performance",
    brand: "CSF Cooling",
    image: "/sites/ind/cat-performance.jpg",
    partPrice: 74000,
    laborPrice: 5500,
    installHours: 4,
    stockStatus: "IN_STOCK",
    stockQty: 3,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "porsche-992-carrera", "honda-civic-fl5", "toyota-gr-yaris", "toyota-gr-supra"],
    specs: [
      "แกนระบายความร้อน Formula 1 Spec ลดอุณหภูมิไอดีได้สูงสุด 25°C ในอากาศเมืองไทย",
      "ป้องกันอาการแรงตก (Heat Soak) เมื่อขับต่อเนื่องหรือลงสนามแข่ง",
      "ติดตั้งตรงจุดยึดโรงงาน (Drop-In Fit) พร้อมการ์ดกันหินในตัว",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "do88-cooling-chargepipe",
    sku: "ACK-DO88-CP-01",
    name: "do88 Sweden Performance Intercooler & Turbo Inlet Pipe Kit",
    category: "Performance",
    brand: "do88",
    image: "/sites/ind/cat-performance.jpg",
    partPrice: 58500,
    laborPrice: 4500,
    installHours: 3,
    stockStatus: "IN_STOCK",
    stockQty: 3,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-f87-m2", "porsche-992-carrera", "toyota-gr-yaris", "audi-rs3-8y"],
    specs: [
      "วิศวกรรมระบบระบายความร้อนจากสวีเดน ทนแรงดันบูสต์สูงไร้ปัญหาท่อแตก",
      "ท่ออลูมิเนียมหล่อและซิลิโคนเสริมผ้าใบ 5 ชั้น",
      "ช่วยเพิ่มความเสถียรของพละกำลังทั้งรถเดิมและรถจูน Stage 1–2",
    ],
    warrantyMonths: 36,
    warrantyKm: 60000,
  },
  {
    id: "recaro-sportster-cs",
    sku: "ACK-REC-SCS-01",
    name: "RECARO Sportster CS / Pole Position Carbon Bucket Seat (1 Seat)",
    category: "Interior",
    brand: "RECARO",
    image: "/sites/ind/cat-interior.jpg",
    partPrice: 98000,
    laborPrice: 3500,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g87-m2", "bmw-f87-m2", "porsche-992-carrera", "porsche-718-cayman", "honda-civic-fl5", "toyota-gr-yaris", "toyota-gr86-zn8", "mini-jcw-f56"],
    specs: [
      "เบาะสปอร์ตแท้จากเยอรมนี โอบกระชับลำตัวลดอาการเมื่อยล้าและยึดตัวในโค้ง",
      "วัสดุหนังแท้ผสม Dinamica Suede มีรางเบาะตรงรุ่นพร้อมตัวหลอก Airbag",
      "ปรับเอนได้ (Sportster CS) หรือ Full Bucket น้ำหนักเบา (Pole Position)",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "jq-werks-magnetic-paddles",
    sku: "ACK-JQW-MAG-01",
    name: "JQ Werks MadTrace Carbon Magnetic Paddle Shifters",
    category: "Interior",
    brand: "JQ Werks",
    image: "/sites/ind/cat-interior.jpg",
    partPrice: 18900,
    laborPrice: 1800,
    installHours: 1,
    stockStatus: "IN_STOCK",
    stockQty: 8,
    leadTimeDays: 0,
    compatibleVehicles: ["bmw-g82-m4", "bmw-g80-m3", "bmw-g87-m2", "bmw-g20-330i", "porsche-992-carrera", "porsche-718-cayman", "amg-w205-c43", "amg-w206-c43", "audi-rs3-8y", "toyota-gr-supra"],
    specs: [
      "แป้นเปลี่ยนเกียร์ระบบแม่เหล็ก CNC ให้เสียงและฟีลลิ่งคลิกคมระดับรถ GT3",
      "ใบพายคาร์บอนไฟเบอร์แท้ 2 แบบในชุด (Standard & Track Long)",
      "ติดตั้งแบบ Plug & Play ตรงรุ่นพวงมาลัยเดิมไม่ตัดต่อสายไฟ",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
  {
    id: "acuity-short-shifter-fl5",
    sku: "ACK-ACU-SHF-FL5",
    name: "Acuity Instruments 4-Way Adjustable Performance Short Shifter",
    category: "Interior",
    brand: "Acuity",
    image: "/sites/ind/cat-interior.jpg",
    partPrice: 24500,
    laborPrice: 2800,
    installHours: 2,
    stockStatus: "IN_STOCK",
    stockQty: 4,
    leadTimeDays: 0,
    compatibleVehicles: ["honda-civic-fl5", "honda-civic-fk8"],
    specs: [
      "ชุดคันเกียร์ CNC อลูมิเนียมปรับระยะ Throw, Gate Spacing และความสูงได้ 4 ทิศทาง",
      "ลดระยะชักเกียร์สั้นลงสูงสุด 40% เข้าเกียร์แม่นยำไร้ระยะฟรี",
      "ของแต่งอันดับ 1 ที่เจ้าของ Civic Type R FL5/FK8 ทั่วโลกเลือกใช้",
    ],
    warrantyMonths: 24,
    warrantyKm: 50000,
  },
];

/* =========================================================================
   SHOWCASE BUILDS (9 Complete Ackermann Garage Thailand Gallery Builds)
   ========================================================================= */
export const SHOWCASE_BUILDS: ShowcaseBuild[] = [
  {
    id: "build-bmw-g82-m4",
    title: "BMW M4 Competition (G82) — Öhlins DFV & BBS FI-R Evo",
    vehicleId: "bmw-g82-m4",
    vehicleLabel: "2024 BMW M4 Competition (G82)",
    categoryTag: "Flagship M Build",
    heroImage: "/sites/ind/latest-bbs-g99-m5.jpg",
    galleryImages: [
      "/sites/ind/latest-bbs-g99-m5.jpg",
      "/images/products/wheel-bbs-fir.jpg",
      "/images/products/susp-coilover-installed.jpg",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "20/11/2026",
    summary:
      "เซ็ตอัพ BMW M4 Competition (G82) สำหรับการขับขี่ความเร็วสูงและ Track Day ติดตั้งโช๊คอัพ Öhlins Road & Track DFV, ล้อฟอร์จ BBS FI-R Evo, ยาง Michelin Pilot Sport Cup 2, เบรค Brembo GT6 380mm และท่อ Akrapovič Titanium",
    stanceSpecs: {
      suspension: "Öhlins Road & Track DFV (-22mm + Corner Balance)",
      wheels: "BBS FI-R Evo 19\"/20\" + Michelin Cup 2 Connect",
      brakes: "Brembo GT6 380mm 2-Piece Monoblock",
      exhaustOrAero: "Akrapovič Titanium + Dry Carbon Aero Package",
    },
    partIds: [
      "ohlins-rt-dfv",
      "bbs-fir-evo-g87",
      "michelin-cup2-connect",
      "brembo-gt6-380mm",
      "akrapovic-titanium-exhaust",
    ],
  },
  {
    id: "build-ind-g87-m2",
    title: "BMW M2 Coupe (G87) — Track & Street Precision Setup",
    vehicleId: "bmw-g87-m2",
    vehicleLabel: "2024 BMW M2 Coupe (G87)",
    categoryTag: "Track & Street Setup",
    heroImage: "/sites/ind/hero-g87-m2.jpg",
    galleryImages: [
      "/sites/ind/hero-g87-m2.jpg",
      "/images/products/wheel-bbs-fir.jpg",
      "/images/products/brake-brembo-gt6.jpg",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "15/11/2026",
    summary:
      "เซ็ตอัพช่วงล่างและล้อเต็มสูตรบนตัวถัง BMW G87 M2 ติดตั้งโช๊ค KW Clubsport 3-Way พร้อมตั้งศูนย์ Corner Balance จับคู่ล้อฟอร์จ BBS FI-R Evo, ยาง Michelin PS4S และระบบเบรกคาร์บอนเซรามิก 400 มม.",
    stanceSpecs: {
      suspension: "KW Clubsport 3-Way Inox-Line (-25mm + Corner Balance)",
      wheels: "BBS FI-R Evo 19\"/20\" + Michelin Pilot Sport 4S",
      brakes: "MMX 400mm Carbon Ceramic 6-Pot System",
      exhaustOrAero: "Eventuri Carbon Intake + Eisenmann Valvetronic",
    },
    partIds: [
      "kw-clubsport-coilovers",
      "bbs-fir-evo-g87",
      "michelin-ps4s-tire",
      "mmx-carbon-ceramic-brakes",
      "eisenmann-g87-exhaust",
    ],
  },
  {
    id: "build-porsche-992-street",
    title: "Porsche 911 Carrera (992) — Öhlins DFV & BBS LM Touring",
    vehicleId: "porsche-992-carrera",
    vehicleLabel: "2024 Porsche 911 Carrera (992)",
    categoryTag: "OEM+ Touring",
    heroImage: "/images/products/wheel-bbs-lm.jpg",
    galleryImages: [
      "/images/products/wheel-bbs-lm.jpg",
      "/images/products/susp-coilover-installed.jpg",
      "/images/products/brake-brembo-detail.jpg",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "08/11/2026",
    summary:
      "เน้นฟีลลิ่งขับสบายในเมืองแต่มั่นใจเต็มร้อยบนทางด่วนและเขาใหญ่ ด้วยโช๊ค Öhlins Road & Track DFV คู่กับล้อฟอร์จ 2 ชิ้น BBS LM และยาง Michelin PS4S พร้อม AP Racing Pro 5000R",
    stanceSpecs: {
      suspension: "Öhlins Road & Track DFV (-20mm Street Spec)",
      wheels: "BBS LM 20\" Forged + Michelin Pilot Sport 4S",
      brakes: "AP Racing Pro 5000R Radi-CAL 6-Pot",
      exhaustOrAero: "3D Precision Alignment & Corner Weight",
    },
    partIds: [
      "ohlins-rt-dfv",
      "bbs-lm-forged",
      "michelin-ps4s-tire",
      "ap-racing-pro5000r",
    ],
  },
  {
    id: "build-civic-fl5-touge",
    title: "Honda Civic Type R (FL5) — RAYS TE37 & Brembo GT6 Spec",
    vehicleId: "honda-civic-fl5",
    vehicleLabel: "2024 Honda Civic Type R (FL5)",
    categoryTag: "JDM Performance",
    heroImage: "/images/products/wheel-rays-te37-car.jpg",
    galleryImages: [
      "/images/products/wheel-rays-te37-car.jpg",
      "/images/products/wheel-rays-te37.jpg",
      "/images/products/susp-kw-v3.png",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "02/11/2026",
    summary:
      "ลดน้ำหนักใต้สปริงและเพิ่มความเฉียบคมในการเข้าโค้งของ Civic Type R FL5 ด้วยโช๊ค KW V3 Inox-Line, ล้อฟอร์จ RAYS TE37 Ultra, ยาง Michelin Pilot Sport 5 และกรอง Eventuri",
    stanceSpecs: {
      suspension: "KW Variant 3 Inox-Line (-20mm Fast Road Setup)",
      wheels: "RAYS Volk Racing TE37 Ultra 18x9.5 + Michelin PS5",
      brakes: "Brembo GT6 380mm Big Brake Upgrade",
      exhaustOrAero: "Eventuri Carbon Intake + 3D Alignment",
    },
    partIds: [
      "kw-v3-inox",
      "rays-te37-ultra",
      "michelin-ps5-tire",
      "brembo-gt6-380mm",
      "eventuri-g87-intake",
    ],
  },
  {
    id: "build-toyota-gr-yaris",
    title: "Toyota GR Yaris (GXPA16) — NeoTech Coilovers & AP Racing Track",
    vehicleId: "toyota-gr-yaris",
    vehicleLabel: "2024 Toyota GR Yaris (GXPA16)",
    categoryTag: "Rally & Track",
    heroImage: "/images/products/wheel-enkei-rpf1-car.jpg",
    galleryImages: [
      "/images/products/wheel-enkei-rpf1-car.jpg",
      "/images/products/wheel-enkei-rpf1.jpg",
      "/images/products/brake-brembo-detail.jpg",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "28/10/2026",
    summary:
      "ปลดล็อกสมรรถนะขับเคลื่อน 4 ล้อ GR-FOUR ด้วยโช๊ค Inverted Monotube จาก NeoTech, เหล็กกันโคลงหน้า-หลัง, ล้อน้ำหนักเบา Enkei RPF1 และเบรกสนาม AP Racing Pro 5000R",
    stanceSpecs: {
      suspension: "NeoTech Monotube + Ackermann Sway Bar Kit",
      wheels: "Enkei RPF1 18x9.5 + Michelin Cup 2 Connect",
      brakes: "AP Racing Pro 5000R 6-Pot J-Hook",
      exhaustOrAero: "Eventuri Carbon Intake + Corner Balance",
    },
    partIds: [
      "neotech-monotube-coilover",
      "ackermann-sway-bar-kit",
      "enkei-rpf1-18",
      "michelin-cup2-connect",
      "ap-racing-pro5000r",
    ],
  },
  {
    id: "build-tesla-model-3-perf",
    title: "Tesla Model 3 Highland Performance — KW V3, Sway Bar & 6-Pot Brakes",
    vehicleId: "tesla-model-3",
    vehicleLabel: "2025 Tesla Model 3 Highland / Performance",
    categoryTag: "EV Performance",
    heroImage: "/images/products/brake-brembo-car.jpg",
    galleryImages: [
      "/images/products/brake-brembo-car.jpg",
      "/images/products/susp-kw-v3.png",
      "/images/products/wheel-enkei-gtc02.jpg",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "21/10/2026",
    summary:
      "แก้ปัญหาช่วงล่างดีดและอาการเบรกไม่มั่นใจของรถ EV แรงม้าสูง ด้วยชุดโช๊คอัพ KW V3 ตรงรุ่น EV, เหล็กกันโคลงหน้า-หลัง, ล้อ Vossen HF-5 และชุดเบรก Brembo GT6 380mm",
    stanceSpecs: {
      suspension: "KW Variant 3 Inox-Line + Ackermann Sway Bars",
      wheels: "Vossen HF-5 20\" Hybrid Forged + Michelin PS4S",
      brakes: "Brembo GT6 380mm 6-Pot Monoblock",
      exhaustOrAero: "Dry Carbon Front Lip & Rear Diffuser",
    },
    partIds: [
      "kw-v3-inox",
      "ackermann-sway-bar-kit",
      "vossen-hf5-forged",
      "michelin-ps4s-tire",
      "brembo-gt6-380mm",
      "dry-carbon-aero-lip-kit",
    ],
  },
  {
    id: "build-gr-supra-a90",
    title: "Toyota GR Supra (A90) — Bilstein B16, BC Forged & Akrapovič",
    vehicleId: "toyota-gr-supra",
    vehicleLabel: "2024 Toyota GR Supra (A90)",
    categoryTag: "Street Sports",
    heroImage: "/sites/ind/hero-g65-x5.jpg",
    galleryImages: [
      "/sites/ind/hero-g65-x5.jpg",
      "/images/products/susp-bilstein-b16.jpg",
      "/images/products/wheel-enkei-pf05.jpg",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "15/10/2026",
    summary:
      "บาลานซ์ขับเคลื่อนล้อหลังเครื่อง B58 ให้ขับสนุกและคมกริบทุกโค้ง ด้วย Bilstein B16 PSS10, ล้อสั่งตัด Flush Fitment จาก BC Forged KL01 และท่อไทเทเนียม Akrapovič",
    stanceSpecs: {
      suspension: "Bilstein B16 PSS10 Monotube (-25mm)",
      wheels: "BC Forged KL01 19\" Custom Offset + Michelin PS4S",
      brakes: "Alcon RC6 6-Pot 380mm Big Brake Kit",
      exhaustOrAero: "Akrapovič Slip-On Titanium Exhaust",
    },
    partIds: [
      "bilstein-b16-pss10",
      "bc-forged-kl01",
      "michelin-ps4s-tire",
      "alcon-rc6-monobloc",
      "akrapovic-titanium-exhaust",
    ],
  },
  {
    id: "build-amg-g63-executive",
    title: "Mercedes-AMG G 63 (W463A) — Brembo 8-Pot 412mm & 22\" Forged",
    vehicleId: "urban-g63-amg",
    vehicleLabel: "2024 Mercedes-AMG G 63 (W463A)",
    categoryTag: "Luxury Performance SUV",
    heroImage: "/sites/urban/banner-g-wagon.webp",
    galleryImages: [
      "/sites/urban/banner-g-wagon.webp",
      "/images/products/brake-brembo-gt6.jpg",
      "/images/products/wheel-enkei-gtc02.jpg",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "10/10/2026",
    summary:
      "เพิ่มพลังการหยุดรถระดับซูเปอร์คาร์ให้ Mercedes-AMG G 63 ด้วยชุดเบรก Brembo GT-BM 8 พอร์ต จานยักษ์ 412mm คู่กับล้อฟอร์จ Vossen HF-5 ขนาด 22 นิ้ว และตั้งศูนย์ 3D เฉพาะทาง",
    stanceSpecs: {
      suspension: "3D Precision Alignment & Ride Height Calibration",
      wheels: "Vossen HF-5 22\" Hybrid Forged + Michelin PS4S",
      brakes: "Brembo GT-BM 8-Pot 412mm 2-Piece Kit",
      exhaustOrAero: "Full Chassis Torque-Spec Inspection",
    },
    partIds: ["brembo-gt-bm8-412mm", "vossen-hf5-forged", "michelin-ps4s-tire"],
  },
  {
    id: "build-defender-110-stance",
    title: "Land Rover Defender 110 (L663) — Executive Stance & 6-Pot Brakes",
    vehicleId: "urban-defender-110",
    vehicleLabel: "2024 Land Rover Defender 110 (L663)",
    categoryTag: "Luxury SUV",
    heroImage: "/sites/urban/banner-defender-grey.webp",
    galleryImages: [
      "/sites/urban/banner-defender-grey.webp",
      "/images/products/brake-brembo-gt6.jpg",
      "/images/products/tire-michelin-ps5.webp",
    ],
    ownerHandle: "Ackermann Garage Bangkok",
    completedDate: "05/10/2026",
    summary:
      "ยกระดับความมั่นใจในการเบรกและอาการโคลงตัวของ SUV ขนาดใหญ่ ด้วยชุดเบรก Brembo GT6 6-Pot จาน 380mm คู่กับล้อ Vossen HF-5 และยาง Michelin Pilot Sport 5",
    stanceSpecs: {
      suspension: "Air Suspension Calibration & 3D Alignment",
      wheels: "Vossen HF-5 22\" + Michelin Pilot Sport 5",
      brakes: "Brembo GT6 6-Pot 380mm Big Brake Kit",
      exhaustOrAero: "Full Chassis & Alignment Check",
    },
    partIds: ["brembo-gt6-380mm", "vossen-hf5-forged", "michelin-ps5-tire"],
  },
];

export const INITIAL_ERP_BOOKINGS: ErpBookingRecord[] = [
  {
    bookingNo: "BK-20261028-042",
    createdAt: "28/10/2026 (14.20)",
    appointmentDate: "03/11/2026",
    appointmentSlot: "09.00 - 13.00 น. (ช่องซ่อม ลิฟท์ 2 - ช่วงล่าง/เบรก)",
    customerName: "ธนภัทร อัครเดช",
    customerPhone: "089-456-7890",
    licensePlate: "3ขฬ 9911 กรุงเทพมหานคร",
    vehicleLabel: "2024 BMW M2 Coupe (G87) S58",
    bayAssigned: "ลิฟท์ 2 (Lift 2) & จุดตั้งศูนย์ 3D",
    partsReadiness: "อะไหล่พร้อมแล้ว (Parts Ready)",
    repairStage: 2,
    items: [
      {
        sku: "IND-KW-CS-001",
        name: "KW Clubsport 3-Way Inox-Line Coilover Kit",
        partPrice: 198000,
        laborPrice: 6500,
        stockStatus: "IN_STOCK",
      },
      {
        sku: "IND-EVN-G87-INT",
        name: "Eventuri Black Carbon Fiber Intake System",
        partPrice: 78000,
        laborPrice: 3500,
        stockStatus: "IN_STOCK",
      },
    ],
    partsTotal: 276000,
    laborTotal: 10000,
    grandTotal: 286000,
    depositPaid: 69000,
    remainingBalance: 217000,
    paymentGatewayRef: "chrg_test_6019ackermann882",
    paymentMethod: "PROMPTPAY_QR",
  },
];

export const INITIAL_WARRANTIES: WarrantyRecord[] = [
  {
    certNo: "WRT-2026-00891",
    productName: "KW Clubsport 3-Way Inox-Line Coilover Kit",
    sku: "IND-KW-CS-001",
    serialOrDot: "SN: KW-CS-992814-TH",
    licensePlate: "3ขฬ 9911 กรุงเทพมหานคร",
    vehicleLabel: "2024 BMW M2 Coupe (G87) S58",
    installedDate: "15/08/2026",
    expiryDate: "15/08/2028",
    installedKm: 12400,
    maxWarrantyKm: 52400,
    status: "ACTIVE",
  },
  {
    certNo: "WRT-2026-00614",
    productName: "Urban x Topaz Hospital-Grade Self-Healing Full Body PPF",
    sku: "URB-TPZ-PPF-001",
    serialOrDot: "LOT: TPZ-DYN-2026-0441",
    licensePlate: "9กษ 911 กรุงเทพมหานคร",
    vehicleLabel: "2024 Land Rover Defender 110 Widetrack",
    installedDate: "10/05/2026",
    expiryDate: "10/05/2036",
    installedKm: 8200,
    maxWarrantyKm: 208200,
    status: "ACTIVE",
  },
];

export function formatTHB(amount: number): string {
  return `฿${amount.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function calculateDeposit(items: CatalogItem[]): {
  partsTotal: number;
  laborTotal: number;
  grandTotal: number;
  depositAmount: number;
  remainingBalance: number;
  depositRuleText: string;
  maxLeadTimeDays: number;
  overallReadiness:
    | "อะไหล่พร้อมแล้ว (Parts Ready)"
    | "รอพัสดุส่งถึงร้าน (Inbound Pending)"
    | "บริการทั่วไป (General Service)";
} {
  const partsTotal = items.reduce((sum, item) => sum + item.partPrice, 0);
  const laborTotal = items.reduce((sum, item) => sum + item.laborPrice, 0);
  const grandTotal = partsTotal + laborTotal;
  const maxLeadTimeDays = items.reduce(
    (max, item) => Math.max(max, item.leadTimeDays),
    0
  );

  const hasPreOrder = items.some((i) => i.stockStatus === "PRE_ORDER");
  const hasPhysicalParts = items.some((i) => i.partPrice > 0);

  let overallReadiness:
    | "อะไหล่พร้อมแล้ว (Parts Ready)"
    | "รอพัสดุส่งถึงร้าน (Inbound Pending)"
    | "บริการทั่วไป (General Service)" = "บริการทั่วไป (General Service)";

  if (hasPreOrder) {
    overallReadiness = "รอพัสดุส่งถึงร้าน (Inbound Pending)";
  } else if (hasPhysicalParts) {
    overallReadiness = "อะไหล่พร้อมแล้ว (Parts Ready)";
  }

  let depositAmount = 0;
  let depositRuleText = "";

  if (items.length === 0) {
    depositAmount = 0;
    depositRuleText = "ยังไม่ได้เลือกรายการจอง";
  } else if (hasPreOrder) {
    depositAmount = Math.round(partsTotal * 0.5);
    depositRuleText = "มัดจำสินค้าพรีออเดอร์ 50% ของค่าสินค้า (หักลดยอดวันรับรถ)";
  } else if (partsTotal > 0) {
    depositAmount = Math.min(2000, partsTotal);
    depositRuleText = `มัดจำล็อกสต็อกอะไหล่ ${formatTHB(depositAmount)} (หักลดยอดวันรับรถ)`;
  } else {
    depositAmount = 1000;
    depositRuleText = "มัดจำจองคิวช่องซ่อมบริการทั่วไปคงที่ ฿1,000.00 (หักลดยอดวันรับรถ)";
  }

  const remainingBalance = Math.max(0, grandTotal - depositAmount);

  return {
    partsTotal,
    laborTotal,
    grandTotal,
    depositAmount,
    remainingBalance,
    depositRuleText,
    maxLeadTimeDays,
    overallReadiness,
  };
}





