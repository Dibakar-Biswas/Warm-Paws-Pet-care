import React from "react";
import PetCategory from "./PetCategory";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Services = () => {
  return (
    <div className="space-y-5">
      <div className="sticky top-0 h-fit">
        <Header></Header>
      </div>
      <PetCategory></PetCategory>
      <Footer></Footer>
    </div>
  );
};

export default Services;