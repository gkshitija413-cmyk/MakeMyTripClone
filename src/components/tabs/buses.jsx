import React, { useState } from "react";

const Buses = () => {
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);

  const [fromCity, setFromCity] = useState({
    city: "New Delhi",
    station: "NDLS, New Delhi Railway Station",
  });
  const [toCity, setToCity] = useState({
    city: "Kanpur",
    station: "CNB, Kanpur Central",
  });
  const [travelDate, setTravelDate] = useState(
    new Date().toLocaleDateString("en-GB")
  );
  const [travelDay, setTravelDay] = useState(
    new Date().toLocaleDateString("en-US", { weekday: "long" })
  );

  const stations = [
    { city: "New Delhi", station: "NDLS, New Delhi Railway Station" },
    { city: "Kanpur", station: "CNB, Kanpur Central" },
    { city: "Lucknow", station: "LKO, Charbagh Railway Station" },
    { city: "Varanasi", station: "BSB, Varanasi Junction" },
    { city: "Agra", station: "AGC, Agra Cantt" },
  ];

  const swapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  return (
    <div>
      <div className="ops1">
        <div className="mydetail">
          <div className="mycheckbox">
            <label>
              <input type="radio" name="type" hidden />
            </label>
            <p>Bus Ticket Booking</p>
          </div>

          <div className="mybrout">
            <div className="myfrom">
              <p onClick={() => setFromOpen(!fromOpen)}>
                From <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_from">
                <h2>{fromCity.city}</h2>
                <h5>{fromCity.station}</h5>
              </div>
              {fromOpen && (
                <ul className="dropdown">
                  {stations.map((s, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setFromCity(s);
                        setFromOpen(false);
                      }}
                    >
                      {s.city} - {s.station}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="swap-btn" onClick={swapCities}>
              <i className="fa-solid fa-right-left"></i>
            </div>

            <div className="myto">
              <p onClick={() => setToOpen(!toOpen)}>
                To <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_to">
                <h2>{toCity.city}</h2>
                <h5>{toCity.station}</h5>
              </div>
              {toOpen && (
                <ul className="dropdown">
                  {stations.map((s, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setToCity(s);
                        setToOpen(false);
                      }}
                    >
                      {s.city} - {s.station}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mydeparture">
              <p onClick={() => setDateOpen(!dateOpen)}>
                Travel Date <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mydate">
                <h2 id="todayDate">{travelDate}</h2>
                <h4>
                  <span id="day">{travelDay}</span>
                </h4>
              </div>
              {dateOpen && (
                <input
                  type="date"
                  onChange={(e) => {
                    setTravelDate(
                      new Date(e.target.value).toLocaleDateString("en-GB")
                    );
                    setTravelDay(
                      new Date(e.target.value).toLocaleDateString("en-US", {
                        weekday: "long",
                      })
                    );
                    setDateOpen(false);
                  }}
                />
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

export default Buses;
