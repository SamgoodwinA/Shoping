import { fetchServer } from "@/app/components/FetchServer";

export default async function Products({ params }) {
  const { id } =  await params;

  const product = await fetchServer(
    `http://localhost:5000/api/products/${id}`
  );

  if (!product) {
    return <h1 style={{ color: "red" }}>Product not found</h1>;
  }
  return (
    <>
      <p style={{width: '900px', margin: '25px', fontFamily: "sans-serif", textAlign: "justify"}}>{product.about}</p>
    </>
  );
}
