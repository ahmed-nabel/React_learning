import { Outlet } from "react-router";
import TheHeader from "../../components/TheHeader/TheHeader";
import TheFooter from "./../../components/TheFooter/TheFooter";
import MyForm from "@/components/MyForm/MyForm";
import MyFormUncontrolled from "@/components/MyForm/MyFormUncontrolled";

export default function MainLayout() {
  return (
    <div className="main-layout">
      <TheHeader />
      <main>
        <Outlet />
        <MyForm />
        <MyFormUncontrolled />
      </main>

      <TheFooter />
    </div>
  );
}
