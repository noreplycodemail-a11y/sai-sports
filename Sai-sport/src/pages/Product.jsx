import ProductHero from "../components/products/ProductHero";
import CollectionNavigation from "../components/products/CollectionNavigation";
import SpecificationsCustomization from "../components/products/SpecificationsCustomization";
import PricingMOQ from "../components/products/PricingMOQ";
import ProductCTA from "../components/products/ProductCTA";

const Products = () => {
  return (
    <main className="bg-white">
      <ProductHero />

      <CollectionNavigation id="product-categories" />

      <SpecificationsCustomization />

      <PricingMOQ />

      <ProductCTA />
    </main>
  );
};

export default Products;
