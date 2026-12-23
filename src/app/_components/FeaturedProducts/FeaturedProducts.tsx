import { getAllProducts } from "@/api/services/routemisr.service";
import ProductCart from "../ProductCart/ProductCart";
import SectionTitle from "../SectionTitle/SectionTitle";

export default async function FeaturedProducts() {
  const allProducts = await getAllProducts();

  return (
    <section className="mx-auto my-8 w-[92%] sm:w-[90%]">
      <SectionTitle first="Featured" highlight="Products" />

      {!allProducts || allProducts.length === 0 ? (
        <p className="my-10 text-center text-gray-500">
          Couldn't load products right now. Please refresh the page.
        </p>
      ) : (
        <div className="my-8 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4  md:grid-cols-3 lg:grid-cols-4  xl:grid-cols-5">
          {allProducts.map((product) => (
            <ProductCart key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
