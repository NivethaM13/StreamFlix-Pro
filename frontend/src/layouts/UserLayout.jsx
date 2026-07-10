import { Outlet } from "react-router-dom";
import DashboardNavbar from "../components/user/DashboardNavbar";

function UserLayout() {
  return (
    <>
      <DashboardNavbar />
      <Outlet />
    </>
  );
}

export default UserLayout;