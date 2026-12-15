import { ProductCategorySection } from "../shared/ProductFamily";
import { HOODIES_CATEGORY_META } from "../../../data/winterProducts";

const Hoodies = ({ alternateBg = false }) => (
  <ProductCategorySection
    meta={HOODIES_CATEGORY_META}
    alternateBg={alternateBg}
  />
);

export default Hoodies;