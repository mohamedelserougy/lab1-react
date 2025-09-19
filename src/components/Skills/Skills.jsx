import React from "react";

export default function Skills() {
  return (
    <>
      <section className=" bg-dark text-white py-5">
        <div className="title text-center">
          <h2>Skills</h2>
          <p className=" w-50 m-auto mt">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Soluta
            architecto atque eius. Delectus, veritatis quos aliquam accusantium,
            tempora cum ratione qui dolorum est totam sequi ipsum iusto aperiam
            placeat temporibus?
          </p>
        </div>
        <div className="contant text-center mt-5">
          <div className="container row">
            <div className="col-md-4">
              <p className=" fs-3">my fouce</p>
              <ul style={{ listStyle: "none" }}>
                <li>web design</li>
                <li className="my-3">responsive</li>
                <li>web development</li>
                <li className="mt-3">ui&ux</li>
              </ul>
            </div>
            <div className="col-md-8">
              <div>
                <div
                  className="progress"
                  role="progressbar"
                  aria-label="Success example"
                  aria-valuenow={25}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="progress-bar text-bg-success"
                    style={{ width: "25%" }}
                  >
                    react
                  </div>
                </div>
                <div
                  className="progress my-3"
                  role="progressbar"
                  aria-label="Info example"
                  aria-valuenow={50}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="progress-bar text-bg-info"
                    style={{ width: "50%" }}
                  >
                    Angular
                  </div>
                </div>
                <div
                  className="progress"
                  role="progressbar"
                  aria-label="Warning example"
                  aria-valuenow={75}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="progress-bar text-bg-warning"
                    style={{ width: "75%" }}
                  >
                    vue.js
                  </div>
                </div>
                <div
                  className="progress mt-3"
                  role="progressbar"
                  aria-label="Danger example"
                  aria-valuenow={100}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="progress-bar text-bg-danger"
                    style={{ width: "100%" }}
                  >
                    node.js
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
