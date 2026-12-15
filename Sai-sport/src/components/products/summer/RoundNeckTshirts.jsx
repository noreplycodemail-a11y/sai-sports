import { ProductCategorySection } from "../shared/ProductFamily";
import { ROUND_NECK_CATEGORY_META } from "../../../data/summerProducts";

const RoundNeckTshirts = ({ alternateBg = true }) => {
  return (
    <ProductCategorySection
      meta={ROUND_NECK_CATEGORY_META}
      alternateBg={alternateBg}
    />
  );
};

export default RoundNeckTshirts;
