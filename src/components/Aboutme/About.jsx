import React from "react";

export default function About() {
  return (
    <div className=" py-5">
      <div className="row">
        <div className="col-md-3">
          <h1 className=" ms-5">About Me</h1>
        </div>
        <div className="col-md-7">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Magnam
            optio unde cumque mollitia explicabo, rem iste velit perspiciatis
            neque omnis ab dolore voluptatum aliquam, reiciendis, possimus magni
            alias. Neque obcaecati consequuntur voluptas aperiam labore sunt
            saepe qui quidem at, rem, quod consectetur enim, soluta voluptates
            delectus cumque dicta adipisci? Cum dignissimos asperiores, quaerat
            reprehenderit mollitia, dolor sint velit unde
          </p>
          <a
            href="/public/M_Resume.pdf"
            download="CV.pdf"
            className=" btn btn-dark mt-3"
          >
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
}
