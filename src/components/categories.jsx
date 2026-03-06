import React from 'react'
import Cush from "../assets/images/cushion.jpg"
import Wall from "../assets/images/wall-dec.jpg"
import Vase from "../assets/images/vases.jpg";
import Lamb from "../assets/images/lamb.jpg";

function categories() {
  return (
    <div>
      <div id="categories">
        <div className="pt-2 ps-4">
          <h1 className=" mt-5 ms-2">Categories</h1>
        </div>
        <div className="container-fluid text-center p-5  ">
          <div className="row g-3 g-sm-4">
            <a className="col-lg-3 category-card ">
              <img src={Cush} className="w-100 img-fluid rounded " />
              <h4 className="category-title">Cushions</h4>
            </a>
            <a className="col-lg-3 category-card">
              <img src={Wall} className="w-100 img-fluid rounded " />
              <h4 className="category-title">Wall Decore</h4>
            </a>

            <a className="col-lg-3 category-card">
              <img src={Vase} className="w-100 img-fluid rounded" />
              <h4 className="category-title">Vases</h4>
            </a>

            <a className="col-lg-3 category-card">
              <img src={Lamb} className="w-100 img-fluid rounded " />
              <h4 className="category-title">Lamps</h4>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default categories
