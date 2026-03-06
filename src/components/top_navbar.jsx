import React from 'react'
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "../styles/style.css"




function top_navbar() {
  return (
    <div>
      <>
        <Navbar className="custom_navbar fixed-top ">
          <Container>
            <Navbar.Brand href="#home"></Navbar.Brand>
            <div className=' mx-auto'>
              <Nav className=" " style={{ gap: "5px" }}>
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#services">Services</Nav.Link>
                <Nav.Link href="#categories">Categories</Nav.Link>
                <Nav.Link href="#product">Products</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </div>
          </Container>
        </Navbar>
      </>
    </div>
  );
}

export default top_navbar
