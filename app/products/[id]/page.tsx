async function getProduct(id: string) {
  await new Promise((resolve) =>
    setTimeout(resolve, 5000)
  );

  const response = await fetch(
    `https://fakestoreapi.com/products/${id}`
  );

  return response.json();
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const {id} = await params
  const product = await getProduct(id);
    console.log("pRAMSID", id)
  return (
    <div>
      <h1>{product.title}</h1>

      <div>alksdjfas {params.id}</div>
    </div>
  );
}