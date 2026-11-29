import { Link } from "react-router";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-170px)]">
      <section className="flex flex-col justify-center items-center  pt-[30px] gap-10">
        <h1 className="flex text-[30px]">Discover Products You'll Love</h1>

        <Link
          className="flex w-[200px] h-[50px]  text-[30px] hover:text-black rounded-md bg-blue-300 justify-center items-centers  text-white"
          to="/products"
        >
          Shop Now
        </Link>
      </section>
    </main>
  );
}
