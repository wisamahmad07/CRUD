import { Link } from "react-router-dom";

const Navbar = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <nav className="flex items-center justify-between bg-gray-900 px-6 py-4 text-white shadow-md">
      {/* Left Side: Navigation Links */}
      <div className="flex gap-6 text-lg font-medium">
        <Link
          to="/"
          className="hover:text-blue-400 transition-colors duration-200"
        >
          Home
        </Link>

        <Link
          to="/tasks"
          className="hover:text-blue-400 transition-colors duration-200"
        >
          Tasks
        </Link>

        <Link
          to="/users"
          className="hover:text-blue-400 transition-colors duration-200"
        >
          Users
        </Link>
      </div>

      {/* Right Side: Logout Button */}
      <button
        onClick={handleLogout}
        className="rounded bg-red-600 px-4 py-2 font-bold hover:bg-red-700 transition-colors duration-200"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
