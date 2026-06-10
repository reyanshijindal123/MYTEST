import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        height: "450px",
      }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "contain",
        }}
      />

      <h3>{product.title}</h3>

      <p>
        {product.description.slice(0, 50)}...
      </p>

      <p>₹{product.price}</p>
       <Link href={`/products/${product.id}`}>
            View Details
          </Link>
    </div>
  );
}