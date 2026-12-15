import { Outlet } from "react-router";
import Header from "../components/user/Header";
import Footer from "../components/user/Footer";

function Userlayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header></Header>
      <div className="flex flex-grow p-3">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default Userlayout;
