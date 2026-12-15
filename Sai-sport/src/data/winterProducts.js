const WINTER_SIZES = ["S", "M", "L", "XL", "XXL"];
const WINTER_FEATURES = ["Warmth", "Durability", "Sharp Team Look"];
const WINTER_DESCRIPTION =
  "Built for warmth, durability and a sharp team look through the colder months.";
const WINTER_BRANDING_NOTE =
  "Contact us to confirm branding and customisation options for this product family.";

const createVariants = (familyId, folder, codes, colors, garmentName) =>
  codes.map((code, index) => ({
    id: `${familyId}-${code}`,
    code,
    name: colors[index],
    image: `/images/products/winter/${folder}/${code}.webp`,
    alt: `${code} ${colors[index]} ${garmentName}`,
  }));

const createFamily = ({
  id,
  name,
  categoryLabel,
  fabric,
  folder,
  codes,
  colors,
  garmentName,
}) => ({
  id,
  name,
  categoryLabel,
  fabric,
  description: WINTER_DESCRIPTION,
  sizes: WINTER_SIZES,
  features: WINTER_FEATURES,
  brandingNote: WINTER_BRANDING_NOTE,
  variants: createVariants(id, folder, codes, colors, garmentName),
});

export const WINTER_BANNER_DATA = {
  eyebrow: "02 — SEASONAL COLLECTION",
  title: "Winter Collection.",
  subtitle:
    "Built for warmth, durability and a sharp team look through the colder months.",
  ctaLabel: "Explore the Range",
  ctaTargetId: "winter-category-tabs",
  image: "/images/products/winter/hero-wint.png",
  fallbackImage: "/images/products/winter.jpg",
  imageAlt:
    "Winter hoodies and tracksuits displayed together on hangers",
  imageFitClass: "object-cover object-[72%_center]",
  imageFrameClass: "bg-[#EFF5F0]",
  imageHeightClass: "h-[200px] sm:h-[280px] md:h-[310px] lg:h-[288px]",
};

export const WINTER_COLLECTION_TABS = [
  { id: "winter-tracksuits", number: "03", label: "Tracksuits" },
  { id: "winter-hoodies", number: "04", label: "Hoodies" },
  { id: "winter-jackets", number: "05", label: "Jackets" },
];

export const TRACKSUITS_CATEGORY_META = {
  id: "winter-tracksuits",
  collection: "winter",
  number: "03",
  label: "TRACKSUITS",
  heading: "Tracksuits",
  description: WINTER_DESCRIPTION,
  families: [
    createFamily({
      id: "ns-tracksuits",
      name: "NS Tracksuits",
      categoryLabel: "TRACKSUITS",
      fabric: "NS Tracksuit",
      folder: "tracksuits/ns",
      codes: ["TS-001", "TS-002", "TS-003", "TS-004"],
      colors: ["Navy / White", "Black", "Charcoal / Orange", "Forest Green / White"],
      garmentName: "NS Tracksuit",
    }),
    createFamily({
      id: "lycra-tracksuits",
      name: "Lycra Tracksuits",
      categoryLabel: "TRACKSUITS",
      fabric: "Lycra",
      folder: "tracksuits/lycra",
      codes: ["NS-001", "NS-002", "NS-003", "NS-004"],
      colors: ["Navy / White", "Black / White", "Royal Blue / White", "Burgundy"],
      garmentName: "Lycra Tracksuit",
    }),
    createFamily({
      id: "super-poly-tracksuits",
      name: "Super Poly Tracksuits",
      categoryLabel: "TRACKSUITS",
      fabric: "Super Poly",
      folder: "tracksuits/super-poly",
      codes: ["SB-001", "SB-002", "SB-003", "SB-004"],
      colors: ["Navy / Cyan", "Black / Red", "Charcoal / Grey", "Olive / White"],
      garmentName: "Super Poly Tracksuit",
    }),
    createFamily({
      id: "cotton-fleece-tracksuits",
      name: "Cotton Fleece Tracksuits",
      categoryLabel: "TRACKSUITS",
      fabric: "Cotton Fleece",
      folder: "tracksuits/cotton-fleece",
      codes: ["CF-001", "CF-002", "CF-003", "CF-004"],
      colors: ["Navy", "Black", "Heather Grey", "Burgundy"],
      garmentName: "Cotton Fleece Tracksuit",
    }),
    createFamily({
      id: "korean-fleece-tracksuits",
      name: "Korean Fleece Tracksuits",
      categoryLabel: "TRACKSUITS",
      fabric: "Korean Fleece",
      folder: "tracksuits/korean-fleece",
      codes: ["KF-001", "KF-002", "KF-003", "KF-004"],
      colors: ["Black", "Royal Blue", "Olive Green", "Charcoal Grey"],
      garmentName: "Korean Fleece Tracksuit",
    }),
    createFamily({
      id: "sublimation-tracksuits",
      name: "Sublimation Tracksuits",
      categoryLabel: "TRACKSUITS",
      fabric: "Sublimation",
      folder: "tracksuits/sublimation",
      codes: ["SU-001", "SU-002", "SU-003", "SU-004"],
      colors: ["Blue / White", "Black / Red", "White / Navy / Orange", "Teal / Navy / Lime"],
      garmentName: "Sublimation Tracksuit",
    }),
  ],
};

export const HOODIES_CATEGORY_META = {
  id: "winter-hoodies",
  collection: "winter",
  number: "04",
  label: "HOODIES",
  heading: "Hoodies",
  description: WINTER_DESCRIPTION,
  families: [
    createFamily({
      id: "cotton-fleece-hoodies",
      name: "Cotton Fleece Hoodies",
      categoryLabel: "HOODIES",
      fabric: "Cotton Fleece",
      folder: "hoodies/cotton-fleece",
      codes: ["HD-001", "HD-002", "HD-003", "HD-004"],
      colors: ["Navy", "Black", "Heather Grey", "Burgundy"],
      garmentName: "Cotton Fleece Hoodie",
    }),
    createFamily({
      id: "korean-fleece-hoodies",
      name: "Korean Fleece Hoodies",
      categoryLabel: "HOODIES",
      fabric: "Korean Fleece",
      folder: "hoodies/korean-fleece",
      codes: ["HD-005", "HD-006", "HD-007", "HD-008"],
      colors: ["Navy", "Olive Green", "Sand", "White"],
      garmentName: "Korean Fleece Hoodie",
    }),
  ],
};

export const JACKETS_CATEGORY_META = {
  id: "winter-jackets",
  collection: "winter",
  number: "05",
  label: "JACKETS",
  heading: "Jackets",
  description: WINTER_DESCRIPTION,
  families: [
    createFamily({
      id: "cotton-fleece-jackets",
      name: "Cotton Fleece Jackets",
      categoryLabel: "JACKETS",
      fabric: "Cotton Fleece",
      folder: "jackets/cotton-fleece",
      codes: ["JK-001", "JK-002", "JK-003", "JK-004"],
      colors: ["Navy", "Black", "Heather Grey", "Forest Green"],
      garmentName: "Cotton Fleece Jacket",
    }),
    createFamily({
      id: "korean-fleece-jackets",
      name: "Korean Fleece Jackets",
      categoryLabel: "JACKETS",
      fabric: "Korean Fleece",
      folder: "jackets/korean-fleece",
      codes: ["JK-005", "JK-006", "JK-007", "JK-008"],
      colors: ["Black", "Navy", "Burgundy", "Charcoal Grey"],
      garmentName: "Korean Fleece Jacket",
    }),
    createFamily({
      id: "winter-puff-jackets",
      name: "Three Layer Winter Puff Jackets",
      categoryLabel: "JACKETS",
      fabric: "Three Layer Winter Puff",
      folder: "jackets/winter-puff",
      codes: ["JK-001", "JK-002", "JK-003", "JK-004"],
      colors: ["Black", "Navy", "Olive Green", "Burgundy"],
      garmentName: "Three Layer Winter Puff Jacket",
    }),
    createFamily({
      id: "sleeveless-winter-puff-jackets",
      name: "Sleeveless Winter Puff Jackets",
      categoryLabel: "JACKETS",
      fabric: "Sleeveless Winter Puff",
      folder: "jackets/sleeveless-puff",
      codes: ["JK-005", "JK-006", "JK-007", "JK-008"],
      colors: ["Brown", "Black", "Navy", "Olive Green"],
      garmentName: "Sleeveless Winter Puff Jacket",
    }),
  ],
};
