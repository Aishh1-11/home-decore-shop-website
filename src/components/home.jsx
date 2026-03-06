import React from "react";
import Img1 from "../assets/images/img1.jpg"
import Carousel from "react-bootstrap/Carousel";

import "../styles/style.css";

function Home() {
  return (
    <div className="mb-5">
      <div className="conatiner vh-100  pt-4 mb-5">
        <div className="text-center mx-auto hero-head mt-5  ">
          <h1>Transform Your Home with Beautiful Decor</h1>
        </div>
        <div className="px-4 hero-wrapper">
          <img src={Img1} className="img-fluid hero-img rounded" />
          <button class="hero-btn">Shop Now</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
