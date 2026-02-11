import { PropsWithChildren, createContext, useCallback, useState } from "react";
import * as utils from "./utils";
import type { JWTPayload } from "jose";

type AuthContextProps = {
  auth: JWTPayload | null;
  makeLoginUrl: () => string;
  makeLogoutUrl: () => string;
  login: (
    accessToken: string,
    idToken: string,
    code: string,
    state: string
  ) => JWTPayload;
};

const initContextData: AuthContextProps = {
  auth: null,
  makeLoginUrl: utils.makeLoginUrl,
  //@ts-expect-error - this is a mock function
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  makeLogoutUrl: () => {},
  //@ts-expect-error - this is a mock function
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  login: () => {},
};

//create a context for the login state
export const AuthContext = createContext(initContextData);

//create a provider for the login state
export const AuthProvider = (props: PropsWithChildren) => {
  const makeLogin = useCallback(
    (accessToken: string, idToken: string, code: string, state: string) => {
      // Initial login: validate access_token and id_token with state check (no refresh token yet)
      const authData = utils.login(accessToken, idToken, undefined, state);
      setData((oldData) => ({
        auth: authData,
        makeLoginUrl: oldData.makeLoginUrl,
        makeLogoutUrl: oldData.makeLogoutUrl,
        login: oldData.login,
      }));
      // Exchange authorization code for tokens (including refresh_token)
      utils.exchangeCodeForToken(code).then((exchangedAuthData) => {
        setData((oldData) => ({
          auth: exchangedAuthData,
          makeLoginUrl: oldData.makeLoginUrl,
          makeLogoutUrl: oldData.makeLogoutUrl,
          login: oldData.login,
        }));
      }).catch((e) => {
        console.error("Code exchange failed:", e);
      });
      return authData;
    },
    []
  );

  const [data, setData] = useState({
    auth: utils.getAuth(),
    makeLoginUrl: utils.makeLoginUrl,
    makeLogoutUrl: utils.makeLogoutUrl,
    login: makeLogin,
  });

  return (
    <AuthContext.Provider value={data}>{props.children}</AuthContext.Provider>
  );
};