import {
  Activity,
  Briefcase,
  HardHat,
  Layers,
  LayoutGrid,
  Scissors,
  Shirt,
  Snowflake,
  Stethoscope,
  Timer,
} from "lucide-react";

export const PRODUCT_CATEGORIES = [
  { id: "all", label: "All Products", icon: LayoutGrid, aliases: [] },
  { id: "track-suits", label: "Track Suits", icon: Activity, aliases: [] },
  { id: "t-shirts", label: "T-Shirts", icon: Shirt, aliases: [] },
  { id: "blazers", label: "Blazers", icon: Briefcase, aliases: [] },
  { id: "jackets", label: "Jackets", icon: Layers, aliases: [] },
  { id: "shirts", label: "Shirts", icon: Scissors, aliases: [] },
  { id: "shorts", label: "Shorts", icon: Timer, aliases: ["sport-shorts"] },
  { id: "medical", label: "Medical", icon: Stethoscope, aliases: ["healthcare"] },
  {
    id: "safety-uniform",
    label: "Safety Uniform",
    icon: HardHat,
    aliases: ["industrial"],
  },
  { id: "sweaters", label: "Sweaters", icon: Snowflake, aliases: [] },
];

/**
 * Resolves a category query slug (including existing homepage aliases) to a canonical category ID.
 */
export const resolveCategoryId = (
  value,
  categories = PRODUCT_CATEGORIES
) => {
  if (!value) return "all";
  const normalized = String(value).trim().toLowerCase();
  const match = categories.find(
    (cat) =>
      cat.id === normalized ||
      cat.aliases?.some((alias) => alias === normalized)
  );
  return match ? match.id : "all";
};
