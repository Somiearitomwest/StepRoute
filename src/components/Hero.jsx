import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Hero = () => {
  const navigate = useNavigate();
  function goToSignUp() {
    navigate("/SignUp");
  }

  return (
    <>
      <Header />
      <div
        className=" hero min-h-screen w-full"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1571008887538-b36bb32f4571?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")`,
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-md">
            <h1 className="mb-5 text-5xl font-bold font-bebas-neue-regular">
              Every Step Leads{" "}
              <p className="text-[#fe751f] font-bebas-neue-regular">
                You Closer
              </p>
            </h1>

            <p
              className="mb-5 text-xl font-Syncopate
"
            >
              No more guessing your distance or direction.{" "}
              <p className="text-[#fe751f]">StepRoute</p> generates accurate
              walking routes tailored to your step goal wherever you start.
            </p>
            <button
              onClick={goToSignUp}
              className=" bg-[#fe751f] text-white py-3 px6 w-30 rounded-lg hover:bg-[#e56715] 
              transition duration-300 cursor-pointer font-bebas-neue-regular mt-2"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Hero;
