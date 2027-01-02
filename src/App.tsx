import { RouterProvider } from "react-router/dom";
import { router } from "./app/router";
import AuthProvider from "./features/auth/AuthProvider";

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={ router } />
    </AuthProvider>
  )
}

export default App