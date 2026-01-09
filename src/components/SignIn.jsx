import Footer from "./Footer";
import { FaFingerprint } from "react-icons/fa";
import { useState } from "react";

const SignIn = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div
        className="flex items-center justify-center min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1603102859961-64b17d43580d?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
        }}
      >
        <div className="flex flex-col items-center justify-center p-8 w-full max-w-sm bg-white/10 rounded-2xl">
          <FaFingerprint className="text-2xl text-[#fe751f] mb-2" />
          <h1 className="text-2xl font-bold mb-4 font-bebas-neue-regular text-[#fe751f]  ">
            Login your account
          </h1>

          <div className="flex text-sm gap-2 mb-6">
            <p>Don't have an account?</p>
            <a
              href="/SignUp"
              className="text-[#fe751f] font-semibold hover:underline"
            >
              Sign up
            </a>
          </div>
          <form action="" className="w-full space-y-4 ">
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend font-bold">Username</legend>
                <input
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  type="text"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none"
                  placeholder="Type here"
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend font-bold">Password</legend>
                <input
                  name="password"
                  value={formData.password}
                  type="password"
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none"
                  placeholder="Type here"
                />
              </fieldset>

              <button className=" w-full bg-[#fe751f] font-bold text-white hover:bg-[#e56715] mt-4 py-2 rounded-full font-bebas-neue-regular">
                Sign In
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default SignIn;
