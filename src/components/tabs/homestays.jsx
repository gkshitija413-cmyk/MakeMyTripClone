import { useState } from "react";

const Homestays = () => {
  const today = new Date();
  const todayDate = today.toLocaleDateString();
  const todayDay = today.toLocaleDateString("en-US", { weekday: "long" });

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowDate = tomorrow.toLocaleDateString();
  const tomorrowDay = tomorrow.toLocaleDateString("en-US", { weekday: "long" });

  const [city, setCity] = useState("Goa");
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const [checkIn, setCheckIn] = useState(todayDate);
  const [showCheckInDropdown, setShowCheckInDropdown] = useState(false);

  const [checkOut, setCheckOut] = useState(tomorrowDate);
  const [showCheckOutDropdown, setShowCheckOutDropdown] = useState(false);

  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [showGuestsDropdown, setShowGuestsDropdown] = useState(false);

  const [price, setPrice] = useState("₹0-₹1500");
  const [showPriceDropdown, setShowPriceDropdown] = useState(false);

  const cities = ["Goa", "New Delhi", "Mumbai", "Jaipur", "Bangalore"];
  const priceRanges = ["₹0-₹1500", "₹1500-₹2500", "₹2500-₹4000", "₹4000+"];

  return (
    <div>
      <div className="ops1">
        <div className="mydetail">
          <div className="mycheckbox">
            <label><input type="radio" name="type" hidden /></label>
            <p>Book your Ideal Homestays - Villas, Apartments & more.</p>
          </div>

          <div className="myrout">
            <div className="myfrom">
              <p onClick={() => setShowCityDropdown(!showCityDropdown)}>
                City, Property Name Or Location <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_from">
                <h2>{city}</h2>
                <h5>India</h5>
              </div>
              {showCityDropdown && (
                <ul className="dropdown">
                  {cities.map((c, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setCity(c);
                        setShowCityDropdown(false);
                      }}
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>
                
              

            <div className="myto">
              <p onClick={() => setShowCheckInDropdown(!showCheckInDropdown)}>
                Check-In <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_to">
                <h2>{checkIn}</h2>
                <h4>{todayDay}</h4>
              </div>
              {showCheckInDropdown && (
                <input
                  type="date"
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setShowCheckInDropdown(false);
                  }}
                />
              )}
            </div>

            <div className="mydeparture">
              <p onClick={() => setShowCheckOutDropdown(!showCheckOutDropdown)}>
                Check-Out <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mydate">
                <h2>{checkOut}</h2>
                <h4>{tomorrowDay}</h4>
              </div>
              {showCheckOutDropdown && (
                <input
                  type="date"
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setShowCheckOutDropdown(false);
                  }}
                />
              )}
            </div>

            <div className="myreturn">
              <p onClick={() => setShowGuestsDropdown(!showGuestsDropdown)}>
                Rooms & Guests <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mmyr_date">
                <h2>{rooms}</h2>
                <p>Rooms</p>
                <h2>{adults}</h2>
                <p>Adults</p>
              </div>
              {showGuestsDropdown && (
                <div className="dropdown">
                  <label>
                    Rooms:{" "}
                    <input
                      type="number"
                      value={rooms}
                      min={1}
                      onChange={(e) => setRooms(Number(e.target.value))}
                    />
                  </label>
                  <label>
                    Adults:{" "}
                    <input
                      type="number"
                      value={adults}
                      min={1}
                      onChange={(e) => setAdults(Number(e.target.value))}
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="mytravellers">
              <p onClick={() => setShowPriceDropdown(!showPriceDropdown)}>
                Price Per Night <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myr_date">
                <h2>{price}</h2>
              </div>
              {showPriceDropdown && (
                <ul className="dropdown">
                  {priceRanges.map((p, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setPrice(p);
                        setShowPriceDropdown(false);
                      }}
                    >
                      {p}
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

export default Homestays;
