import Navbar from "../Components/Landing/Navbar";
import Hero from "../Components/Landing/Hero";
import Features from "../Components/Landing/Features";

import Footer from "../Components/Landing/Footer";
import ProblemShift from "../Components/Landing/ProblemShift";

import Workflow from "../Components/Landing/WorkFlow";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <div className="wrapper flex "><Hero />
      <ProblemShift/></div>
    
      <Workflow/>
      <Features />
     
      <Footer />
    </div>
  );
}
