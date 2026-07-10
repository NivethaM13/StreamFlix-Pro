import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/admin/AdminNavbar";

function ManagerLayout() {
  return (
    <>
      <AdminNavbar />
      <Outlet />
    </>
  );
}

export default ManagerLayout;