import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function AppLayout() {
  return (
    <>
      <Navbar />

      <main style={{ padding: "30px", minHeight: "80vh" }}>
        <h2>AppLayout is working!</h2>

        <Outlet />
      </main>
    </>
  );
}

export default AppLayout;