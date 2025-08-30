import React, { useState } from "react";

const Flights = () => {
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);
  const [depOpen, setDepOpen] = useState(false);
  const [returnOpen, setReturnOpen] = useState(false);
  const [travellerOpen, setTravellerOpen] = useState(false);

  const [fromCity, setFromCity] = useState({
    city: "New Delhi",
    airport: "DEL, Indira Gandhi International Airport",
  });
  const [toCity, setToCity] = useState({
    city: "Mumbai",
    airport: "BOM, Chhatrapati Shivaji International Airport",
  });

  const [todayDate, setTodayDate] = useState(
    new Date().toLocaleDateString("en-GB")
  );
  const [todayDay, setTodayDay] = useState(
    new Date().toLocaleDateString("en-US", { weekday: "long" })
  );

  const [returnDate, setReturnDate] = useState("");
  const [returnDay, setReturnDay] = useState("");

  const [traveller, setTraveller] = useState("1 Traveller - Economy");

  const cities = [
    { city: "New Delhi", airport: "DEL, Indira Gandhi International Airport" },
    { city: "Mumbai", airport: "BOM, Chhatrapati Shivaji International Airport" },
    { city: "Bengaluru", airport: "BLR, Kempegowda International Airport" },
    { city: "Kolkata", airport: "CCU, Netaji Subhas Chandra Bose International Airport" },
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
            <label><input type="radio" name="type" /> One Way</label>
            <label><input type="radio" name="type" /> Round Trip</label>
            <label><input type="radio" name="type" /> Multi City</label>
            <p>Book International and Domestic Flights</p>
          </div>

          <div className="myrout">
            <div className="myfrom">
              <p onClick={() => setFromOpen(!fromOpen)}>
                From <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_from">
                <h1>{fromCity.city}</h1>
                <h5>{fromCity.airport}</h5>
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
                      {c.city} - {c.airport}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="fswap-btn" onClick={swapCities}>
              <i className="fa-solid fa-right-left"></i>
            </div>

            <div className="myto">
              <p onClick={() => setToOpen(!toOpen)}>
                To <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_to">
                <h1>{toCity.city}</h1>
                <h5>{toCity.airport}</h5>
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
                      {c.city} - {c.airport}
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
                <h2 id="todayDate">{todayDate}</h2>
                <h4><span id="day">{todayDay}</span></h4>
              </div>
              {depOpen && (
                <input
                  type="date"
                  onChange={(e) => {
                    setTodayDate(
                      new Date(e.target.value).toLocaleDateString("en-GB")
                    );
                    setTodayDay(
                      new Date(e.target.value).toLocaleDateString("en-US", {
                        weekday: "long",
                      })
                    );
                    setDepOpen(false);
                  }}
                />
              )}
            </div>

            <div className="myreturn">
              <p onClick={() => setReturnOpen(!returnOpen)}>
                Return <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myr_date">
                {returnDate ? (
                  <>
                    <h2>{returnDate}</h2>
                    <h4>{returnDay}</h4>
                  </>
                ) : (
                  <h6>
                    <strong>Tap to add a return date for bigger discounts</strong>
                  </h6>
                )}
              </div>
              {returnOpen && (
                <input
                  type="date"
                  onChange={(e) => {
                    setReturnDate(
                      new Date(e.target.value).toLocaleDateString("en-GB")
                    );
                    setReturnDay(
                      new Date(e.target.value).toLocaleDateString("en-US", {
                        weekday: "long",
                      })
                    );
                    setReturnOpen(false);
                  }}
                />
              )}
            </div>

            <div className="mytravellers">
              <p onClick={() => setTravellerOpen(!travellerOpen)}>
                Travellers & class <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myr_date">
                <h2>{traveller.split(" - ")[0]}</h2>
                <p>{traveller.split(" - ")[1]}</p>
              </div>
              {travellerOpen && (
                <div className="dropdown">
                  <p onClick={() => { setTraveller("1 Traveller - Economy"); setTravellerOpen(false); }}>
                    1 Traveller - Economy
                  </p>
                  <p onClick={() => { setTraveller("2 Travellers - Business"); setTravellerOpen(false); }}>
                    2 Travellers - Business
                  </p>
                  <p onClick={() => { setTraveller("3 Travellers - First Class"); setTravellerOpen(false); }}>
                    3 Travellers - First Class
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mychat">
            <div className="mytype">
              <div className="mywrite">
                <h4>Select a special fare</h4>
                <h4 className="myh4">EXTRA SAVING</h4>
              </div>
              <div className="myt">
                <input type="radio" name="types" id="Regular" />
                <p><strong>Regular</strong></p>
                <p>Regular fares</p>
              </div>
              <div className="myt">
                <input type="radio" name="types" id="Student" />
                <p><strong>Student</strong></p>
                <p>Extra discounts/baggage</p>
              </div>
              <div className="myt">
                <input type="radio" name="types" id="SeniorCitizen" />
                <p><strong>Senior Citizen</strong></p>
                <p>Up to ₹600 off</p>
              </div>
              <div className="myt">
                <input type="radio" name="types" id="ArmedForces" />
                <p><strong>Armed Forces</strong></p>
                <p>Up to ₹600 off</p>
              </div>
              <div className="myt">
                <input type="radio" name="types" id="DoctorAndNurses" />
                <p><strong>Doctor and Nurses</strong></p>
                <p>Up to ₹600 off</p>
              </div>
            </div>
            <div className="mytracker">
              <div className="mytrac_box">
                <i className="fa-solid fa-ticket"></i>
                <p> Flight Tracker</p>
              </div>
            </div>
          </div>

          <div className="mycancellation">
            <input type="checkbox" name="cancellation" id="cancellation" />
            <p>
              <strong>Add Zero Cancellation </strong>
              Get 100% refund on cancellation
              <button type="button" className="link-button" aria-label="View Details">View Details</button>
            </p>
            <i className="fa-solid fa-bookmark"></i>
          </div>
        </div>
      </div>
      <div className="mysearch" style={{ cursor: "pointer" }}>
        <h2>SEARCH</h2>
      </div>
    </div>

  );
};

export default Flights;
