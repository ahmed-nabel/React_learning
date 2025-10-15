import AuthLayout from "@/Layout/AuthLayout/AuthLayout";
import MainLayout from "@/Layout/MainLayout/MainLayout";
import authMiddleware from "@/middlewares/authMiddleware";
import Admin from "@/Pages/Admin/Admin";
import Cart from "@/Pages/Cart/Cart";
import Category from "@/Pages/Category/Category";
import Home from "@/Pages/Home/Home";
import Login from "@/Pages/Login/Login";
import NotFound from "@/Pages/NotFound/NotFound";
import { ProductDetails } from "@/Pages/ProductDetails/ProductDetails";
import Register from "@/Pages/Register/Register";
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      {
        Component: MainLayout,
        middleware: [authMiddleware],

        children: [
          {
            index: true,
            Component: Home,
          },
          {
            path: "cart",
            Component: Cart,
          },
          {
            path: "category",
            Component: Category,
          },
          {
            path: "product-details/:id",
            Component: ProductDetails,
            // loader: productData,
          },
          {
            path: "admin",
            Component: Admin,
            // loader: authMiddleware,
          },

          {
            path: "*",
            Component: NotFound,
          },
        ],
      },
      {
        Component: AuthLayout,
        children: [
          {
            path: "login",
            Component: Login,
          },
          {
            path: "register",
            Component: Register,
          },
        ],
      },
    ],
  },
]);

export default router;
