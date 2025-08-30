import React, { useState } from "react";

const Cabs = () => {
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);
  const [depOpen, setDepOpen] = useState(false);
  const [retOpen, setRetOpen] = useState(false);
  const [pickupOpen, setPickupOpen] = useState(false);

  const today = new Date();
  const [todayDate, setTodayDate] = useState(today.toLocaleDateString("en-GB"));
  const [todayDay, setTodayDay] = useState(
    today.toLocaleDateString("en-US", { weekday: "long" })
  );

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const [tomorrowDate, setTomorrowDate] = useState(
    tomorrow.toLocaleDateString("en-GB")
  );
  const [tomorrowDay, setTomorrowDay] = useState(
    tomorrow.toLocaleDateString("en-US", { weekday: "long" })
  );

  const [fromCity, setFromCity] = useState("Mumbai");
  const [toCity, setToCity] = useState("Pune");
  const [pickupTime, setPickupTime] = useState("10:00 AM");

  const cities = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Chennai", "Hyderabad"];
  const times = [
    "06:00 AM",
    "08:00 AM",
    "10:00 AM",
    "12:00 PM",
    "03:00 PM",
    "06:00 PM",
    "09:00 PM",
  ];

  const swapCities = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  return (
    <div>
      <div className="ops1">
        <div className="mydetail">
          <div className="mycheckbox">
            <label><input type="radio" name="type" /> Outstanding One Way</label>
            <label><input type="radio" name="type" /> Outstanding Round Trip</label>
            <label><input type="radio" name="type" /> Airport Transfer</label>
            <label><input type="radio" name="type" /> Hourly Rentals</label>
            <p>Online Cab Booking</p>
          </div>

          <div className="myrout">
            <div className="myfrom">
              <p onClick={() => setFromOpen(!fromOpen)}>
                From <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_from">
                <h2>{fromCity}</h2>
              </div>
              {fromOpen && (
                <ul className="dropdown">
                  {cities.map((c, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setFromCity(c);
                        setFromOpen(false);
                      }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="cswap-btn" onClick={swapCities}>
              <i className="fa-solid fa-right-left"></i>
            </div>

            <div className="myto">
              <p onClick={() => setToOpen(!toOpen)}>
                To <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_to">
                <h2>{toCity}</h2>
              </div>
              {toOpen && (
                <ul className="dropdown">
                  {cities.map((c, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setToCity(c);
                        setToOpen(false);
                      }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mydeparture">
              <p onClick={() => setDepOpen(!depOpen)}>
                Departure <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mydate">
                <h2>{todayDate}</h2>
                <h4><span>{todayDay}</span></h4>
              </div>
              {depOpen && (
                <input
                  type="date"
                  onChange={(e) => {
                    const d = new Date(e.target.value);
                    setTodayDate(d.toLocaleDateString("en-GB"));
                    setTodayDay(d.toLocaleDateString("en-US", { weekday: "long" }));
                    setDepOpen(false);
                  }}
                />
              )}
            </div>

            <div className="myreturn">
              <p onClick={() => setRetOpen(!retOpen)}>
                Return <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myr_date">
                <h2>{tomorrowDate}</h2>
                <h4><span>{tomorrowDay}</span></h4>
              </div>
              {retOpen && (
                <input
                  type="date"
                  onChange={(e) => {
                    const d = new Date(e.target.value);
                    setTomorrowDate(d.toLocaleDateString("en-GB"));
                    setTomorrowDay(d.toLocaleDateString("en-US", { weekday: "long" }));
                    setRetOpen(false);
                  }}
                />
              )}
            </div>

            <div className="mytravellers">
              <p onClick={() => setPickupOpen(!pickupOpen)}>
                Pickup Time <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myr_date">
                <h2>{pickupTime}</h2>
              </div>
              {pickupOpen && (
                <ul className="dropdown">
                  {times.map((t, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setPickupTime(t);
                        setPickupOpen(false);
                      }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div>
            <a href="/">+Add Stops</a>
          </div>
        </div>
      </div>
      <div className="mysearch" style={{ cursor: "pointer" }}>
        <h2>SEARCH</h2>
      </div>
    </div>

  );
};

export default Cabs;
