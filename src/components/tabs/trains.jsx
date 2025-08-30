import React, { useState } from "react";

const Trains = () => {
  const today = new Date();
  const formattedToday = today.toISOString().split("T")[0];

  const fromOptions = ["New Delhi", "Mumbai", "Chennai", "Hyderabad", "Kolkata"];
  const toOptions = ["Kanpur", "Lucknow", "Varanasi", "Patna", "Jaipur"];
  const classOptions = ["ALL", "Sleeper", "AC 3 Tier", "AC 2 Tier", "First Class"];

  const [from, setFrom] = useState("New Delhi");
  const [to, setTo] = useState("Kanpur");
  const [travelClass, setTravelClass] = useState("ALL");
  const [travelDate, setTravelDate] = useState(formattedToday);

  const [showFrom, setShowFrom] = useState(false);
  const [showTo, setShowTo] = useState(false);
  const [showClass, setShowClass] = useState(false);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div>
      <div className="ops1">
        <div className="mydetail">
          <div className="mycheckbox">
            <label><input type="radio" name="type" /> Book Train Tickets</label>
            <label><input type="radio" name="type" /> Check PNR Status</label>
            <label><input type="radio" name="type" /> Live Train Status</label>
            <p><strong>Train Ticket Booking</strong> IRCTC Authorized e-ticketing</p>
          </div>

          <div className="mytrout">
            <div className="myfrom">
              <p>
                From{" "}
                <i
                  className="fa-solid fa-angle-down"
                  onClick={() => setShowFrom(!showFrom)}
                ></i>
              </p>
              <div className="myarea_from">
                <h2>{from}</h2>
                <h5>{from === "New Delhi" ? "NDLS, New Delhi Railway Station" : "Custom Station"}</h5>
              </div>
              {showFrom && (
                <ul className="dropdown">
                  {fromOptions.map((place, idx) => (
                    <li
                      key={idx}
                      onClick={() => {
                        setFrom(place);
                        setShowFrom(false);
                      }}
                    >
                      {place}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button className="trainswap-btn" onClick={handleSwap}>
              <i className="fa-solid fa-right-left"></i>
            </button>

            <div className="myto">
              <p>
                To{" "}
                <i
                  className="fa-solid fa-angle-down"
                  onClick={() => setShowTo(!showTo)}
                ></i>
              </p>
              <div className="myarea_to">
                <h2>{to}</h2>
                <h5>{to === "Kanpur" ? "CNB, Kanpur Central" : "Custom Station"}</h5>
              </div>
              {showTo && (
                <ul className="dropdown">
                  {toOptions.map((place, idx) => (
                    <li
                      key={idx}
                      onClick={() => {
                        setTo(place);
                        setShowTo(false);
                      }}
                    >
                      {place}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mydeparture">
              <p>
                Travel Date{" "}
                <i
                  className="fa-solid fa-angle-down"
                  onClick={() =>
                    document.getElementById("datePicker").showPicker?.()
                  }
                ></i>
              </p>
              <div className="mydate">
                <h2>{travelDate}</h2>
                <h4>
                  <span>
                    {new Date(travelDate).toLocaleDateString("en-US", {
                      weekday: "long",
                    })}
                  </span>
                </h4>
              </div>
              <input
                type="date"
                id="datePicker"
                value={travelDate}
                min={formattedToday}
                onChange={(e) => setTravelDate(e.target.value)}
                style={{ display: "none" }}
              />
            </div>

            <div className="mytravellers">
              <p>
                Class{" "}
                <i
                  className="fa-solid fa-angle-down"
                  onClick={() => setShowClass(!showClass)}
                ></i>
              </p>
              <div className="myr_date">
                <h2>{travelClass}</h2>
                <p>{travelClass === "ALL" ? "All Class" : travelClass}</p>
              </div>
              {showClass && (
                <ul className="dropdown">
                  {classOptions.map((cls, idx) => (
                    <li
                      key={idx}
                      onClick={() => {
                        setTravelClass(cls);
                        setShowClass(false);
                      }}
                    >
                      {cls}
                    </li>
                  ))}
                </ul>
              )}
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

export default Trains;
