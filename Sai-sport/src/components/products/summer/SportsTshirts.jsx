import { ProductCategorySection } from "../shared/ProductFamily";
import { SPORTS_CATEGORY_META } from "../../../data/summerProducts";

const SportsTshirts = ({ alternateBg = false }) => {
  return (
    <ProductCategorySection
      meta={SPORTS_CATEGORY_META}
      alternateBg={alternateBg}
    />
  );
};

export default SportsTshirts;
