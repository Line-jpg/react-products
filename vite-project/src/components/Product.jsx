export default function Product({ product }) {
  return (
    <article className="product">
      <img src={product.image} className="product-image" />
      <div className="product-info">
        <h2 className="product-title">{product.title}</h2>
        <p className="product-description">{product.description}</p>
        <span className="product-price">Pris: {product.price} kr</span>
      </div>
    </article>
  );
}
