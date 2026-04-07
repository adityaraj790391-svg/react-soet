import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import SideBanner from "./components/SideBanner/SideBanner";
import Parent from "./Propspassing/Parent";
import Child from "./Propspassing/Child"; 


function App() {
  return (
    <>
      {/* <Navbar />
      <Hero />
      <SideBanner /> */}
      <Parent />
    </>
  );
}

export default App;
