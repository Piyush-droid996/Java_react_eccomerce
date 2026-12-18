function ProductImages({ product }) {
  return (
    <img
      src={product.imageUrl}
      alt={product.name}
      className="product-detail-image"
      loading="eager"
    />
  );
}

export default ProductImages;
