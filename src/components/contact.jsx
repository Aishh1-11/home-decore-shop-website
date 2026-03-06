import React from "react";

function Contact() {
  return (
    <section id="contact">
      <div className="container-fluid py-5">
        <h1 className="mb-4 ms-3">Contact Us</h1>

        <div className="row ms-5 me-5">
          {/* Contact Info */}
          <div className="col-lg-5 mb-4">
            <h4>Get in Touch</h4>
            <p>Email: decorhome@gmail.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: Kerala, India</p>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <form>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />
              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
              />
              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Your Message"
              ></textarea>

              <button className="btn contact-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
