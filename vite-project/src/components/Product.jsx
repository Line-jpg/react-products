export default function Product({ title, description, price }) {
  return (
    <article className="product">
      <h2>{title}</h2>
      <p>{description}</p>
      <span>Pris: {price} kr</span>
    </article>
  );
}
