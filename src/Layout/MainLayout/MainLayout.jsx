import { Outlet } from "react-router";
import TheHeader from "../../components/TheHeader/TheHeader";
import TheFooter from "./../../components/TheFooter/TheFooter";

export default function MainLayout() {
  return (
    <div className="main-layout">
      <TheHeader />
      <main>
        <Outlet />
      </main>
      <TheFooter />
    </div>
  );
}
