import "./App.css";
import Hero from "./components/Hero";
import { Routes, Route } from "react-router-dom";
import StepSetUp from "./components/StepSetUp";
import MapPage from "./components/MapPage";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";

function App() {
  return (
    <>
      <div className="">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/StepSetup" element={<StepSetUp />} />
          <Route path="/MapPage" element={<MapPage />} />
          <Route path="/SignIn" element={<SignIn />} />
          <Route path="/SignUp" element={<SignUp />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
