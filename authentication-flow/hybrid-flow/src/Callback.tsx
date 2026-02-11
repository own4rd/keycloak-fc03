import { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthProvider";

export function Callback() {
  const { hash } = useLocation();
  const { login, auth } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (auth) {
      navigate("/login");
      return;
    }

    const searchParams = new URLSearchParams(hash.replace("#", ""));
    const accessToken = searchParams.get("access_token") as string;
    const idToken = searchParams.get("id_token") as string;
    const code = searchParams.get("code") as string;
    const state = searchParams.get("state") as string;

    if (!accessToken || !idToken || !code || !state) {
      navigate("/login");
      return;
    }

    try {
      login(accessToken, idToken, code, state);
    } catch (e) {
      console.error(e);
      navigate("/login");
    }

  }, [hash, login, auth, navigate]);

  return <div>Loading...</div>;
}