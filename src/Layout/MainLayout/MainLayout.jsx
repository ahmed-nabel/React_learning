import { Outlet } from "react-router";
import TheHeader from "../../components/TheHeader/TheHeader";
import TheFooter from "./../../components/TheFooter/TheFooter";
import MyForm from "@/components/MyForm/MyForm";

export default function MainLayout() {
  return (
    <div className="main-layout">
      <TheHeader />
      <main>
        <Outlet />
        <MyForm />
      </main>

      <TheFooter />
    </div>
  );
}
