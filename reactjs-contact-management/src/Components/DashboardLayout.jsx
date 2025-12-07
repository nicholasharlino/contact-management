import { Link, Outlet, useNavigate } from "react-router";
import { useEffectOnce, useLocalStorage } from "react-use";
import { alertConfirm } from "../lib/alert";

export default function DashboardLayout() {
  const [token, _] = useLocalStorage("token", "");
  const navigate = useNavigate();

  useEffectOnce(() => {
    if (!token) {
      navigate("/login");
    }
  });

  async function handleLogout() {
    if (!(await alertConfirm("Are you sure you want to log out?"))) {
      return;
    }
    navigate("/dashboard/users/logout");
  }

  return (
    <>
      <div className="bg-linear-to-br from-gray-900 to-gray-800 min-h-screen flex flex-col">
        {/* Header with right-aligned menu */}
        <header className="bg-gradient shadow-lg">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link
              to="/dashboard/contacts"
              className="flex items-center hover:opacity-90 transition-opacity duration-200"
            >
              <i className="fas fa-address-book text-white text-2xl mr-3" />
              <div className="text-white font-bold text-xl">
                Contact Management
              </div>
            </Link>
            <nav>
              <ul className="flex space-x-6">
                <li>
                  <Link
                    to="/dashboard/users/profile"
                    className="text-gray-100 hover:text-white flex items-center transition-colors duration-200"
                  >
                    <i className="fas fa-user-circle mr-2" />
                    <span>Profile</span>
                  </Link>
                </li>
                <li>
                  <Link
                    onClick={handleLogout}
                    to="#"
                    className="text-gray-100 hover:text-white flex items-center transition-colors duration-200"
                  >
                    <i className="fas fa-sign-out-alt mr-2" />
                    <span>Logout</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        {/* Main content */}
        <main className="container mx-auto px-4 py-8 grow">
          <Outlet />

          {/* Footer */}
          <div className="mt-10 mb-6 text-center text-gray-400 text-sm animate-fade-in">
            <p>© 2025 Contact Management. All rights reserved.</p>
          </div>
        </main>
      </div>
    </>
  );
}
