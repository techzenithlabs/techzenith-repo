import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 bg-blue-800 shadow">

      <h1 className="text-xl font-bold text-white bg-gray-800 px-4 py-2 rounded">
        TechZenith
      </h1>

      <div className="space-x-6">

       <Link to="/" className="text-white hover:text-black">
         Home
        </Link>

        <Link to="/about-us" className="text-white hover:text-black">
          About Us
        </Link>

        <Link to="/register" className="text-white hover:text-black">
          Register
        </Link>

        <Link to="/login" className="text-white hover:text-black">
          Login
        </Link>

      </div>

    </nav>
  );
}