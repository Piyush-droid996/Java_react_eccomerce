import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getProductById } from "../../api/productApi";

import ProductImages from "../../components/product/ProductImages/ProductImages";
import ProductInfo from "../../components/product/ProductInfo/ProductInfo";
import RelatedProducts from "../../components/product/RelatedProducts/RelatedProducts";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [result, setResult] = useState({ id: null, product: null, hasError: false });

  useEffect(() => {
    const controller = new AbortController();

    getProductById(id, controller.signal)
      .then((response) => setResult({ id, product: response.data, hasError: false }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ id, product: null, hasError: true });
        }
      })

    return () => controller.abort();
  }, [id]);

  const loading = result.id !== id;
  const product = loading ? null : result.product;
  const hasError = !loading && result.hasError;

  if (loading) {
    return <div className="container product-detail-state" role="status">Loading product…</div>;
  }

  if (hasError || !product) {
    return (
      <div className="container product-detail-state" role="alert">
        <h2>Product unavailable</h2>
        <p>We couldn’t load this product. Please return to the catalog and try again.</p>
        <Link className="btn btn-primary" to="/">Back to shopping</Link>
      </div>
    );
  }

  return (
    <section className="container product-detail-page">
      <div className="product-detail-layout">
        <div className="product-detail-visual">
          <ProductImages product={product} />
        </div>

        <div className="product-detail-copy">
          <ProductInfo product={product} />
        </div>
      </div>

      <RelatedProducts
        categoryId={product.categoryId}
        currentProductId={product.productId}
      />
    </section>
  );
}

export default ProductDetails;
