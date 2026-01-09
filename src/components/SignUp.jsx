import Footer from "./Footer";
import { useState } from "react";

const SignUp = () => {
  const [formData, setFormData] = useState({
    email: "",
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
            'url("https://images.unsplash.com/photo-1466761366829-84fd59a22e0b?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
        }}
      >
        <div className="flex flex-col items-center justify-center p-8 w-full max-w-sm bg-black/60 rounded-2xl">
          <h1 className="text-2xl font-bold mb-4 font-bebas-neue-regular text-[#fe751f]  ">
            Create an Account
          </h1>

          <div className="flex text-sm gap-2 mb-6">
            <p>Already have an account?</p>
            <a
              href="/SignIn"
              className="text-[#fe751f] font-semibold hover:underline"
            >
              Sign In
            </a>
          </div>
          <form action="" className="w-full space-y-4">
            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend font-bold">Email</legend>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="text"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none"
                  placeholder="Type here"
                />
              </fieldset>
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
                  onChange={handleChange}
                  type="password"
                  className="w-full bg-transparent border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none"
                  placeholder="Type here"
                />
              </fieldset>

              <button
                className=" w-full bg-[#fe751f] font-bold text-white hover:bg-[#e56715] mt-4 py-2 rounded-full font-bebas-neue-regular"
                type="submit"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SignUp;
