import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faFacebook, faTwitter } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
      <footer className="bg-dark text-light py-4">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div>
          <h5 className="mb-3">GET IN TOUCH</h5>
          <p>
            <FontAwesomeIcon icon={faEnvelope} className="me-2" />
            kr12@hotmail.com
          </p>
          <p>
            <FontAwesomeIcon icon={faPhone} className="me-2" />
            717-555-1234
          </p>
        </div>

        {/* Center - Button */}
        <div className="my-3 my-md-0">
          <a href="mailto:kr12@hotmail.com" className="btn btn-outline-light">
            CONTACT ME
          </a>
        </div>

        {/* Right - Social & Copyright */}
        <div className="text-center text-md-end">
          <div className="mb-2">
            <a href="https://linkedin.com" className="text-light me-3">
              <FontAwesomeIcon icon={faLinkedin} size="lg" />
            </a>
            <a href="https://facebook.com" className="text-light me-3">
              <FontAwesomeIcon icon={faFacebook} size="lg" />
            </a>
            <a href="https://twitter.com" className="text-light">
              <FontAwesomeIcon icon={faTwitter} size="lg" />
            </a>
          </div>
          <small>Copyright © 2019 KR</small>
        </div>
      </div>
    </footer>
  );
}
