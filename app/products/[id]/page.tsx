export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {

  const response = await fetch(
    `https://fakestoreapi.com/products/${params.id}`
  );

  const product = await response.json();

  return (
    <div>

      <h1>{product.title}</h1>

      <p>${product.price}</p>

    </div>
  );
}