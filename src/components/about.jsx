import React from 'react'
import Carousel from "react-bootstrap/Carousel";
import Img4 from "../assets/images/Img4.jpg"

import Img3 from "../assets/images/Img3.jpg";
import Img2 from "../assets/images/Img2.jpg";
import Img5 from "../assets/images/Img5.jpg";

function about() {
  return (
    <div id="about">
      <div className="pt-2 ps-4">
        <h1 className="text-white mt-5 ms-2">About Us</h1>
      </div>
      <div className="container-fluid ">
        <div className="row  ">
          {/* Carousel Section */}
          <div className="col-lg-5 g-4 me-5 mb-5 ">
            <Carousel>
              <Carousel.Item>
                <img className="hero-img w-100" src={Img2} alt="First slide" />
                <Carousel.Caption>
                  <h3>Beautiful Home Decor</h3>
                  <p>Transform your living space with elegant designs.</p>
                </Carousel.Caption>
              </Carousel.Item>

              <Carousel.Item>
                <img className="hero-img w-100" src={Img3} alt="Second slide" />
                <Carousel.Caption>
                  <h3>Modern Style</h3>
                  <p>Stylish decor for every room.</p>
                </Carousel.Caption>
              </Carousel.Item>

              <Carousel.Item>
                <img className="hero-img w-100" src={Img5} alt="Third slide" />
                <Carousel.Caption>
                  <h3>New Collection</h3>
                  <p>Discover our latest arrivals.</p>
                </Carousel.Caption>
              </Carousel.Item>
            </Carousel>
          </div>

          {/* About Text Section */}
          <div className="col-lg-6 text-white ps-lg-5 mt-5  pt-4 pt-lg-4">
            <div className="row g-4">
              <div className="col-md-6">
                <h5>Who We Are</h5>
                <p>
                  We are passionate about helping people create beautiful,
                  comfortable, and inspiring living spaces. Our store offers a
                  wide range of home decor products designed to add style,
                  warmth, and personality to every home. We focus on providing
                  designs that suit different tastes and lifestyles, ensuring
                  each space feels unique and welcoming.
                </p>
              </div>

              <div className="col-md-6">
                <h5>What We Offer</h5>
                <p>
                  We provide a carefully curated collection of modern and
                  stylish home decor items, including decorative pieces,
                  functional furniture, and unique accents for every room. Each
                  product is chosen with attention to quality, design, and
                  affordability, so our customers can create elegant interiors
                  without compromise..
                </p>
              </div>
            </div>
            <div className="row mt-5 pt-4">
              <div className="col-md-6">
                <h5>Our Mission</h5>
                <p>
                  Our mission is to make stylish home decor accessible to
                  everyone. We aim to inspire creativity and transform ordinary
                  spaces into extraordinary ones, helping people turn their
                  homes into places of comfort, beauty, and personal expression.
                </p>
              </div>

              <div className="col-md-6">
                <h5>Our Vision</h5>
                <p>
                  Our vision is to become a trusted destination for home decor
                  lovers who value quality, style, and thoughtful design. We
                  continuously strive to introduce new ideas, innovative
                  products, and better experiences that help our customers
                  create homes they love to live in.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default about
