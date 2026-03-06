import React from "react";

function Footer() {
  return (
    <footer id="footer">
      <div className="container py-4">
        <div className=" text-center text-lg-start">
          {/* Brand */}
          <div className="text-center mb-3">
            <h4>DecorHome</h4>
            <p>Beautiful home decor items to make your space elegant.</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 DecorHome. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
