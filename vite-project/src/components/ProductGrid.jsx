import Product from "./Product";

export default function ProductGrid() {
  const products = [
    {
      id: 1,
      title: "missekat 1",
      description: "En fin missekat",
      price: "500",
    },

    {
      id: 2,
      title: "missekat 2",
      description: "En sød missekat",
      price: "1000",
    },

    {
      id: 3,
      title: "missekat 3",
      description: "En meget fin missekat",
      price: "1500",
    },

    {
      id: 4,
      title: "missekat 4",
      description: "En endnu mere fin missekat",
      price: "2500",
    },

    {
      id: 5,
      title: "missekat 5",
      description: "Den fineste missekat",
      price: "3000",
    },

    {
      id: 6,
      title: "missekat 6",
      description: "En kæmpe missekat",
      price: "5000",
    },
  ];
  return (
    <section className="product-grid">
      {products.map((product) => (
        <Product
          key={product.id}
          title={product.title}
          description={product.description}
          price={product.price}
        />
      ))}
    </section>
  );
}
