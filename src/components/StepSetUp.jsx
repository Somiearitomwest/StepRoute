import React from "react";
import { useState } from "react";
import { FaPencil } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const StepSetUp = () => {
  const [formData, setFormData] = useState({
    numberOfSteps: "",
    origin: "",
    destination: "",
  });
  const navigate = useNavigate();
  function gotoMap() {
    navigate("/MapPage");
  }
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div
        className="flex items-center justify-center min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1708437888590-9eed085a4b19?q=80&w=2936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="flex flex-col items-center justify-center bg-black/70 p-10 rounded-lg shadow-md w-full max-w-sm relative z-10">
          <h1 className="text-xl text-[#fe751f] font-bold mb-4 font-bebas-neue-regular">
            Enter your route information
          </h1>
          <form action="" className="w-full ">
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend font-bold">
                  Number of Steps
                </legend>
                <input
                  name="numberOfSteps"
                  value={formData.numberOfSteps}
                  onChange={handleChange}
                  type="number"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none"
                  placeholder="Type here"
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend font-bold">Origin</legend>
                <input
                  name="origin"
                  value={formData.origin}
                  onChange={handleChange}
                  type="text"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none"
                  placeholder="Type here"
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend font-bold">
                  Destination
                </legend>
                <input
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  type="text"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none"
                  placeholder="Type here"
                />
              </fieldset>

              <button
                className=" w-full bg-[#fe751f] font-bold text-white hover:bg-[#e56715] mt-4 py-2 rounded-full font-bebas-neue-regular"
                type="submit"
                onClick={gotoMap}
              >
                Create Route
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
export default StepSetUp;
