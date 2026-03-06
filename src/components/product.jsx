import React from "react";
import Pillow from "../assets/images/pillow.jpg";
import Buddha from "../assets/images/Buddha.jpg";
import Ceramicpot from "../assets/images/flower-vase.jpg";
import Light from "../assets/images/fairy-lights.jpg";

function Products() {
  return (
    <div id="product">
      <div className="pt-2 ps-4">
        <h1 className="mt-5 ms-2">Featured Products</h1>
      </div>

      <div className="container-fluid p-5">
        <div className="row g-4">
          <div className="col-lg-3 col-md-6">
            <div className="card product-card">
              <img src={Pillow} className="card-img-top" />
              <div className="card-body">
                <h5>Pillow set</h5>
                <p>₹899</p>
                <button className="btn btn-sm buy-btn">View</button>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="card product-card">
              <img src={Buddha} className="card-img-top" />
              <div className="card-body">
                <h5>Buddha</h5>
                <p>₹1299</p>
                <button className="btn btn-sm buy-btn">View</button>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="card product-card">
              <img src={Ceramicpot} className="card-img-top" />
              <div className="card-body">
                <h5>Ceramic pot</h5>
                <p>₹699</p>
                <button className="btn btn-sm buy-btn">View</button>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="card product-card">
              <img src={Light} className="card-img-top" />
              <div className="card-body">
                <h5>Fairy Lights</h5>
                <p>₹1499</p>
                <button className="btn btn-sm buy-btn">View</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
