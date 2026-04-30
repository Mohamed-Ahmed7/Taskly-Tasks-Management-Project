import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
} from "react-router";

import AuthLayout from "../layouts/AuthLayout";
import RegisterPage from "../pages/Register";
import LoginPage from "../pages/Login";
import ForgetPasswordPage from "../pages/ForgetPassword";

const routes = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<AuthLayout />}>
      <Route index element={<Navigate to="register" />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="forget-password" element={<ForgetPasswordPage />} />
    </Route>,
  ),
);
export default routes;
