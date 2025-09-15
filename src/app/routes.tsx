import { lazy } from "react";
import { useRoutes } from "react-router-dom";
import Statistic from "../layout/components/Statistic";
import UsersTable from "../features/user/UsersTable";
import ProductsTable from "../features/product/ProductsTable";
import Analytics from "../features/analytics/Analytics";

const DashboardLayout = lazy(() => import("../layout/DashboardLayout"));
const Auth = lazy(() => import("../features/auth/pages/Auth"));
const Register = lazy(() => import("../features/auth/pages/Register"));
const Login = lazy(() => import("../features/auth/pages/Login"));
const Otp = lazy(() => import("../features/auth/pages/Otp"));


const AppRoutes = () => {
  return useRoutes([
    {
      path: "/",
      element: <DashboardLayout />,
      children: [
        { index: true, element: <Statistic /> },
        { path: "users", element: <UsersTable /> },
        { path: "products", element: <ProductsTable /> },
        { path: "analytics", element: <Analytics /> },

      ],
    },
    { path: "/auth", element: <Auth /> },
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "/otp", element: <Otp /> },
  ]);
};

export default AppRoutes;
