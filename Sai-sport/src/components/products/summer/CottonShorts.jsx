import { ProductCategorySection } from "../shared/ProductFamily";
import { COTTON_SHORTS_CATEGORY_META } from "../../../data/summerProducts";

const CottonShorts = ({ alternateBg = true }) => {
  return (
    <ProductCategorySection
      meta={COTTON_SHORTS_CATEGORY_META}
      alternateBg={alternateBg}
    />
  );
};

export default CottonShorts;
