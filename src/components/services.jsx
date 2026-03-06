import React from 'react'

function services() {
  return (
    <div id="services">
      <div className="pt-2 ps-4">
        <h1 className=" mt-5 ms-2">Our Services</h1>
      </div>
      <div className="container-fluid text-center p-5  ">
        <div className="row g-3 g-sm-4">
          <div className="col-lg-3">
            <div className="card border border-1  me-lg-4 h-100 rounded p-5">
              Interior Design Consultation Help customers choose the right
              decor, colors, and furniture layouts for their home.
            </div>
          </div>
          <div className="col-lg-3">
            <div className="card  border border-1  h-100 me-lg-4 rounded p-5">
              Personalized Product Recommendations Suggest products based on
              customer preferences, style, or room size
            </div>
          </div>

          <div className="col-lg-3">
            <div className="card  border border-1  h-100 me-lg-4 rounded p-5">
              Home Styling Guides Provide tips, blogs, or guides on arranging
              furniture and decor.
            </div>
          </div>

          <div className="col-lg-3">
            <div className="card  border border-1  h-100 me-lg-4 rounded p-5">
              Custom Orders / Made-to-Measure Items Offer custom-sized or
              personalized home decor pieces.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default services
