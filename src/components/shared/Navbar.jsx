import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header className="flex w-[100%] h-[70px] p-[20px] justify-between align-center border-[1px]  bg-blue-200">
      <strong
        className="text-[25px] text-white
 "
      >
        My Store
      </strong>
      <nav>
        <div className="flex gap-5 text-[20px] text-white">
          <NavLink className=" hover:text-black" to="/">
            Home
          </NavLink>
          <NavLink className=" hover:text-black" to="/products">
            Products
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
