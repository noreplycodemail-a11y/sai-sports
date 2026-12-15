import { ProductCategorySection } from "../shared/ProductFamily";
import { COLLAR_CATEGORY_META } from "../../../data/summerProducts";

const CollarTshirts = ({ alternateBg = false }) => {
  return <ProductCategorySection meta={COLLAR_CATEGORY_META} alternateBg={alternateBg} />;
};

export default CollarTshirts;
