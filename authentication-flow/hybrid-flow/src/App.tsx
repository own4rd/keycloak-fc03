import { RouterProvider, createBrowserRouter, useRouteError, Link } from "react-router-dom";
import { Login } from "./Login";
import { Logout } from "./Logout";
import { Callback } from "./Callback";
import { AuthProvider } from "./AuthProvider";
import { Admin } from "./Admin";
import { PrivateRoute } from "./PrivateRoute";

function ErrorBoundary() {
  const error = useRouteError() as Error;
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Something went wrong</h1>
      <p>{error?.message || "An unexpected error occurred."}</p>
      <Link to="/login">Go to Login</Link>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "login",
    element: <Login />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "logout",
    element: <Logout />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "admin",
    element: (
      <PrivateRoute>
        <Admin />
      </PrivateRoute>
    ),
    errorElement: <ErrorBoundary />,
  },
  {
    path: "callback",
    element: <Callback />,
    errorElement: <ErrorBoundary />,
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;