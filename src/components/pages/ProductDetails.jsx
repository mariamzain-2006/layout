import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);

        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="flex flex-col mx-auto rounded-md justify-center items-center gap-2.5  w-[70%] h-[500px] p-[30px] bg-blue-50">
      <h1 className="flex pt-[40px]">{product.title}</h1>

      <img src={product.thumbnail} alt={product.title} width="250" />

      <p>{product.description}</p>
      <h3>Price: ${product.price}</h3>
      <p>Category: {product.category}</p>
      <p>Rating: {product.rating}</p>
    </div>
  );
}
