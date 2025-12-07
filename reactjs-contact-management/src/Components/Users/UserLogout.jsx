import { useNavigate } from "react-router";
import { useEffectOnce, useLocalStorage } from "react-use";
import { userLogout } from "../../lib/api/userApi";
import { alertError, alertSuccess } from "../../lib/alert";

export default function UserLogout() {
  const [token, setToken] = useLocalStorage("token", "");
  const navigate = useNavigate();

  useEffectOnce(() => {
    async function logoutUser() {
      const response = await userLogout(token);
      const responseBody = await response.json();
      console.log(responseBody);

      if (response.status === 200) {
        await alertSuccess("You have successfully logged out!");
        setToken("");
        navigate("/login");
      } else {
        await alertError(responseBody.errors);
      }
    }
    logoutUser();
  });

  return <></>;
}
