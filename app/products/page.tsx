import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default async function ProductsPage() {
  const response = await fetch(
    "https://fakestoreapi.com/products"
  );

  const products = await response.json();

  return (
  <div
    style={{
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "20px",
    }}
  >
    <h1>Products</h1>

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
      }}
    >
      {products.map((product: any) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  </div>
);
}