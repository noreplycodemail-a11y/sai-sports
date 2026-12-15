import { ProductCategorySection } from "../shared/ProductFamily";
import { TRACKSUITS_CATEGORY_META } from "../../../data/winterProducts";

const Tracksuits = ({ alternateBg = false }) => (
  <ProductCategorySection
    meta={TRACKSUITS_CATEGORY_META}
    alternateBg={alternateBg}
  />
);

export default Tracksuits;