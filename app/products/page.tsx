import Counter from "../../components/counter";
export default function ProductsPage() {

  const products = [
    "Laptop",
    "Mobile",
    "Keyboard"
  ];

  return (
    <div>

      <h1>Products</h1>

      {products.map((product) => (
        <p>{product}</p>
      ))}
      <Counter/>

    </div>
  );
}