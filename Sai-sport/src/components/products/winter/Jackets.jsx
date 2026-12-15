import { ProductCategorySection } from "../shared/ProductFamily";
import { JACKETS_CATEGORY_META } from "../../../data/winterProducts";

const Jackets = ({ alternateBg = false }) => (
  <ProductCategorySection
    meta={JACKETS_CATEGORY_META}
    alternateBg={alternateBg}
  />
);

export default Jackets;