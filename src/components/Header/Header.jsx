import React from "react";
import heroImage from "../../assets/kaitieReed.jpeg";

export default function Header() {
  return (
    <>
      <section className="position-relative">
        <img
          src={heroImage}
          alt="Hero Background"
          className="w-100 vh-100"
          style={{ objectFit: "cover" }}
        />

        <div className="position-absolute top-50 start-0 translate-middle-y text-white p-5">
          <h1 className="display-4 fw-bold">Katie Reed</h1>
          <p className="lead">Web Developer & Designer</p>
          <a href="#contact" className="btn btn-outline-light btn-lg mt-3">
            Contact Me
          </a>
        </div>
      </section>
    </>
  );
}
