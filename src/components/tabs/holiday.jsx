import { useState } from "react";

const Holidays = () => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const todayDate = today.toLocaleDateString();
  const tomorrowDate = tomorrow.toLocaleDateString();

  const [fromCity, setFromCity] = useState("New Delhi");
  const [toCity, setToCity] = useState("Goa");
  const [departureDate, setDepartureDate] = useState(tomorrowDate);
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [openDropdown, setOpenDropdown] = useState(null);

  const cities = ["New Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata"];
  const destinations = ["Goa", "Maldives", "Singapore", "Dubai", "Bali"];

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  return (
    <div>
      <div className="ops1">
        <div className="mydetail">
          <div className="my_checkbox">
            <div className="c">Search</div>
            <div className="c">Honeymoon</div>
            <div className="c">Book@1</div>
            <div className="c">Group Tour Packages</div>
            <div className="c">Maldives Packages</div>
            <div className="c">Domestic Sales</div>
          </div>

          <div className="myrout">
            <div className="myfrom">
              <p onClick={() => setOpenDropdown(openDropdown === "from" ? null : "from")}>
                From City <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_from">
                <h2>{fromCity}</h2>
              </div>
              {openDropdown === "from" && (
                <ul className="dropdown">
                  {cities.map((city, index) => (
                    <li key={index} onClick={() => { setFromCity(city); setOpenDropdown(null); }}>
                      {city}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button className="holiswap-btn" onClick={handleSwap}>
              <i className="fa-solid fa-right-left"></i>
            </button>

            <div className="myto">
              <p onClick={() => setOpenDropdown(openDropdown === "to" ? null : "to")}>
                To City/Country <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_to">
                <h2>{toCity}</h2>
              </div>
              {openDropdown === "to" && (
                <ul className="dropdown">
                  {destinations.map((dest, index) => (
                    <li key={index} onClick={() => { setToCity(dest); setOpenDropdown(null); }}>
                      {dest}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mydeparture">
              <p onClick={() => setOpenDropdown(openDropdown === "departure" ? null : "departure")}>
                Departure Date <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mydate">
                <h2>{departureDate}</h2>
              </div>
              {openDropdown === "departure" && (
                <input
                  type="date"
                  onChange={(e) => {
                    setDepartureDate(e.target.value);
                    setOpenDropdown(null);
                  }}
                />
              )}
            </div>

            <div className="myreturn">
              <p onClick={() => setOpenDropdown(openDropdown === "rooms" ? null : "rooms")}>
                Rooms & Guests <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mmyr_date">
                <h2>{rooms}</h2>
                <p>Rooms</p>
                <h2>{adults}</h2>
                <p>Adults</p>
              </div>
              {openDropdown === "rooms" && (
                <div className="dropdown">
                  <label>
                    Rooms:
                    <input type="number" value={rooms} min="1" onChange={(e) => setRooms(e.target.value)} />
                  </label>
                  <label>
                    Adults:
                    <input type="number" value={adults} min="1" onChange={(e) => setAdults(e.target.value)} />
                  </label>
                </div>
              )}
            </div>

            <div className="mytravellers">
              <p onClick={() => setOpenDropdown(openDropdown === "filters" ? null : "filters")}>
                Filters <i className="fa-solid fa-angle-down"></i>
              </p>
              {openDropdown === "filters" && (
                <div className="dropdown">
                  <p>Beach Holidays</p>
                  <p>Adventure</p>
                  <p>Family</p>
                  <p>Luxury</p>
                </div>
              )}
            </div>
          </div>

          <p className="left">Holiday Packages</p>
        </div>
      </div>
      <div className="mysearch" style={{ cursor: "pointer" }}>
        <h2>SEARCH</h2>
      </div>
    </div>

  );
};

export default Holidays;
