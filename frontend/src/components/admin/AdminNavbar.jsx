import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaArrowLeft, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function AdminNavbar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-zinc-900 text-white px-8 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-red-500">
        StreamFlix Pro
      </h1>

      <div className="flex gap-4">

        <Link
          to="/admin"
          className="bg-blue-600 px-4 py-2 rounded"
        >
          <FaHome className="inline mr-2" />
          Home
        </Link>

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 px-4 py-2 rounded"
        >
          <FaArrowLeft className="inline mr-2" />
          Back
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-4 py-2 rounded"
        >
          <FaSignOutAlt className="inline mr-2" />
          Logout
        </button>

      </div>

    </nav>
  );
}

export default AdminNavbar;