import { useState, useEffect } from "react";
import { Link } from "react-router";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        console.log(error);
        setError("Something went wrong while loading products");
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <section className="flex justify-center align-center flex-col pt-[30px] w-[100%]">
      <h1 className="flex justify-center items-center  text-[30px] flex-col">
        Our Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 rounded-md p-[20px] items-center gap-10  ">
        {products.map((product) => (
          <div
            className="flex flex-col border-[1px] p-[20px] gap-2.5 w-[200px] h-[300px] bg-blue-50 items-center justify-center"
            key={product.id}
          >
            <img
              className="flex h-[50%] w-[100%]"
              src={product.thumbnail}
              alt={product.title}
              width="150"
            />

            <h2>{product.title}</h2>

            <p>{product.price}$</p>

            <Link
              className="flex w-[100px] h-[30px] rounded-md bg-blue-300 justify-center items-centers  text-white"
              to={`/products/${product.id}`}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
