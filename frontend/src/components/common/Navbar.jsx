import { Link } from "react-router-dom";
import { FaSearch, FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-4xl font-extrabold text-red-600 tracking-wide"
        >
          StreamFlix Pro
        </Link>

        {/* Menu */}
        <div className="hidden lg:flex items-center gap-10 text-white font-medium">

          <Link to="/" className="hover:text-red-500 duration-300">
            Home
          </Link>

          <Link to="/movies" className="hover:text-red-500 duration-300">
            Movies
          </Link>

          <Link to="/series" className="hover:text-red-500 duration-300">
            TV Shows
          </Link>

          <Link to="/genres" className="hover:text-red-500 duration-300">
            Genres
          </Link>

        </div>

        {/* Right Side */}

        <div className="flex items-center gap-6">

          <FaSearch
            className="text-white text-xl cursor-pointer hover:text-red-600"
          />

          <Link
            to="/login"
            className="text-white hover:text-red-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700 duration-300"
          >
            Register
          </Link>

          <FaUserCircle
            className="text-3xl text-white cursor-pointer hover:text-red-600"
          />

        </div>

      </div>
    </nav>
  );
}

export default Navbar;