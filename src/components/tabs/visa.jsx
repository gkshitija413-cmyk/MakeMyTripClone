import React, { useState } from "react";

const Visa = () => {
  const [destination, setDestination] = useState("Where You Are Going?");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const [showDest, setShowDest] = useState(false);

  const destinations = [
    "USA",
    "UK",
    "Canada",
    "Australia",
    "Germany",
    "France",
    "Singapore",
    "Dubai",
  ];

  return (
    <div>
      <div className="ops1">
        <div className="mydetail">
          <div className="myvcheckbox">
            <label>
              <input type="radio" name="type" hidden />
            </label>
            <p>Visa On Time: Powered By Experts</p>
          </div>

          <div className="myvrout">
            <div className="myfrom">
              <p>
                Select Destination{" "}
                <i
                  className="fa-solid fa-angle-down"
                  onClick={() => setShowDest(!showDest)}
                ></i>
              </p>
              <div className="myarea_from">
                <h2>{destination}</h2>
              </div>
              {showDest && (
                <ul className="dropdown">
                  {destinations.map((d, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setDestination(d);
                        setShowDest(false);
                      }}
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="myto">
              <p>
                Date Of Departure{" "}
                <i
                  className="fa-solid fa-angle-down"
                  onClick={() =>
                    document.getElementById("departureInput").showPicker()
                  }
                ></i>
              </p>
              <div className="myarea_to">
                <h2>{departureDate || "Select Date"}</h2>
                <input
                  type="date"
                  id="departureInput"
                  style={{ display: "none" }}
                  onChange={(e) => setDepartureDate(e.target.value)}
                />
              </div>
            </div>

            <div className="mydeparture">
              <p>
                Date Of Return{" "}
                <i
                  className="fa-solid fa-angle-down"
                  onClick={() =>
                    document.getElementById("returnInput").showPicker()
                  }
                ></i>
              </p>
              <div className="mydate">
                <h2>{returnDate || "Select Date"}</h2>
                <input
                  type="date"
                  id="returnInput"
                  style={{ display: "none" }}
                  onChange={(e) => setReturnDate(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="mychat">
            <div className="mytype">
              <p style={{ color: "#1e00ff" }}>
                <i
                  className="fa-regular fa-circle-check"
                  style={{ color: "#1e00ff" }}
                ></i>{" "}
                99.3% Approval Rate &nbsp;
                <i
                  className="fa-regular fa-circle-check"
                  style={{ color: "#1e00ff" }}
                ></i>{" "}
                24x7 Customer Service
              </p>
            </div>
            <div>
              <p>Apply For Visa</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mysearch" style={{ cursor: "pointer" }}>
        <h2>SEARCH</h2>
      </div>
    </div>

  );
};

export default Visa;
