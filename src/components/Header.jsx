import React from "react";
import logo from "../assets/sr.png";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  function goToSignIn() {
    navigate("/SignIn");
  }

  return (
    <>
      <div className="flex justify-between px-6 py-3 z-10">
        <img src={logo} alt="Step route logo" className="w-80 h-10 mr-2 " />
        <div>
          <div className="navbar-end">
            <button
              className=" bg-[#fe751f] py-3 px-5 text-sm whitespace-nowrap  transition duration-300 cursor-pointer hover:bg-[#e56715] text-white rounded-lg font-bebas-neue-regular"
              onClick={goToSignIn}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
