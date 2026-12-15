import {
  Check,
  Droplets,
  Feather,
  Layers,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  Wind,
} from "lucide-react";

const getFeatureIcon = (label = "") => {
  const lower = label.toLowerCase();
  if (lower.includes("breath")) return Wind;
  if (lower.includes("light")) return Feather;
  if (lower.includes("quick") || lower.includes("dry")) return Droplets;
  if (lower.includes("durable") || lower.includes("long lasting") || lower.includes("flexible"))
    return ShieldCheck;
  if (lower.includes("bamboo") || lower.includes("natural") || lower.includes("sustain"))
    return Leaf;
  if (lower.includes("heat") || lower.includes("cotton")) return Sun;
  if (lower.includes("collar") || lower.includes("structured")) return Layers;
  if (lower.includes("soft") || lower.includes("feel")) return Sparkles;
  return Check;
};

const ProductFeatures = ({ features = [] }) => {
  if (!features.length) return null;

  return (
    <div className="flex flex-col gap-2">
      <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#687787]">
        Key Features
      </span>
      <ul className="flex flex-wrap gap-2">
        {features.map((feature) => {
          const item =
            typeof feature === "string" ? { label: feature } : feature;
          const Icon = getFeatureIcon(item.label);
          return (
            <li
              key={item.label}
              title={item.detail || undefined}
              className="product-feature-item inline-flex items-center gap-2 rounded-[7px] border border-[#243B60]/10 bg-[#F7F9F8] px-3 py-1.5 text-[12.5px] font-medium text-[#243B60]"
            >
              <Icon
                className="h-3.5 w-3.5 shrink-0 text-[#38834B]"
                aria-hidden="true"
              />
              <span>{item.label}</span>
              {item.detail && (
                <span className="hidden text-[11.5px] font-normal text-[#526071] sm:inline">
                  — {item.detail}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ProductFeatures;
