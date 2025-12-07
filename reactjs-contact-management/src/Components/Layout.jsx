import { Outlet, useNavigate } from "react-router";
import { useEffectOnce, useLocalStorage } from "react-use";

export default function Layout() {
  const [token, _] = useLocalStorage("token", "");
  const navigate = useNavigate();

  useEffectOnce(() => {
    if (token) {
      navigate("/dashboard/contacts");
    } else {
      navigate("/login");
    }
  });
  return (
    <>
      <div className="bg-linear-to-br from-gray-900 to-gray-800 min-h-screen flex items-center justify-center p-4">
        <Outlet />
      </div>
    </>
  );
}
