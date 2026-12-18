import { useEffect, useState } from "react";
import { getProductsByCategory } from "../api/productApi";

function useRelatedProducts(categoryId, currentProductId) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryId) {
      setLoading(false);
      setProducts([]);
      return;
    }

    let cancelled = false;

    async function fetchRelatedProducts() {
      try {
        setLoading(true);

        const response = await getProductsByCategory(categoryId);

        if (cancelled) return;

        const filteredProducts = response.data.filter(
          (product) => product.productId !== currentProductId,
        );

        setProducts(filteredProducts);
      } catch (error) {
        if (!cancelled) console.error(error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchRelatedProducts();

    return () => {
      cancelled = true;
    };
  }, [categoryId, currentProductId]);

  return {
    products,
    loading,
  };
}

export default useRelatedProducts;
