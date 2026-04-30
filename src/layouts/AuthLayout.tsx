import { Outlet } from "react-router";
import logo from "../assets/text-logo.svg";


const AuthLayout = () => {
  return (
    <>
      <header className="h-20 p-6 bg-background">
        <img src={logo} alt="logo" />
      </header>
      <Outlet />
    </>
  );
};

export default AuthLayout;
