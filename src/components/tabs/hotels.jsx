import { useState } from "react";

const Hotels = () => {
  const today = new Date();
  const todayDate = today.toLocaleDateString();
  const todayDay = today.toLocaleDateString("en-US", { weekday: "long" });

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowDate = tomorrow.toLocaleDateString();
  const tomorrowDay = tomorrow.toLocaleDateString("en-US", { weekday: "long" });

  const [fromCity, setFromCity] = useState({ city: "Goa", country: "India" });
  const [checkIn, setCheckIn] = useState({ date: todayDate, day: todayDay });
  const [checkOut, setCheckOut] = useState({
    date: tomorrowDate,
    day: tomorrowDay,
  });
  const [rooms, setRooms] = useState({ rooms: 1, adults: 2 });
  const [price, setPrice] = useState("₹0-₹1500");

  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <div>
      <div className="ops1">
        <div className="mydetail">
          <div className="mycheckbox">
            <label>
              <input type="radio" name="type" /> Upto 4 Rooms
            </label>
            <label>
              <input type="radio" name="type" /> Group Deals
            </label>
            <p>
              Book Domestic and International Property Online. To list your
              property <a href="#">Click Here</a>
            </p>
          </div>

          <div className="myrout">
            <div className="myfrom">
              <p onClick={() => toggleDropdown("from")}>
                City, Property Name Or Location{" "}
                <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_from">
                <h2>{fromCity.city}</h2>
                <h5>{fromCity.country}</h5>
              </div>
              {openDropdown === "from" && (
                <ul className="dropdown">
                  <li onClick={() => setFromCity({ city: "Goa", country: "India" })}>Goa, India</li>
                  <li onClick={() => setFromCity({ city: "Mumbai", country: "India" })}>Mumbai, India</li>
                  <li onClick={() => setFromCity({ city: "New York", country: "USA" })}>New York, USA</li>
                </ul>
              )}
            </div>

            <div className="myto">
              <p onClick={() => toggleDropdown("checkin")}>
                Check-In <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myarea_to">
                <h2>{checkIn.date}</h2>
                <h4>
                  <span>{checkIn.day}</span>
                </h4>
              </div>
              {openDropdown === "checkin" && (
                <ul className="dropdown">
                  <li onClick={() => setCheckIn({ date: todayDate, day: todayDay })}>
                    {todayDate} ({todayDay})
                  </li>
                  <li onClick={() => setCheckIn({ date: tomorrowDate, day: tomorrowDay })}>
                    {tomorrowDate} ({tomorrowDay})
                  </li>
                </ul>
              )}
            </div>

            <div className="mydeparture">
              <p onClick={() => toggleDropdown("checkout")}>
                Check-Out <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mydate">
                <h2>{checkOut.date}</h2>
                <h4>
                  <span>{checkOut.day}</span>
                </h4>
              </div>
              {openDropdown === "checkout" && (
                <ul className="dropdown">
                  <li onClick={() => setCheckOut({ date: tomorrowDate, day: tomorrowDay })}>
                    {tomorrowDate} ({tomorrowDay})
                  </li>
                  <li
                    onClick={() =>
                      setCheckOut({
                        date: new Date(tomorrow.setDate(tomorrow.getDate() + 1)).toLocaleDateString(),
                        day: new Date(tomorrow).toLocaleDateString("en-US", { weekday: "long" }),
                      })
                    }
                  >
                    +2 Days
                  </li>
                </ul>
              )}
            </div>

            <div className="myreturn">
              <p onClick={() => toggleDropdown("rooms")}>
                Rooms & Guests <i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="mmyr_date">
                <h2>{rooms.rooms}</h2>
                <p>Rooms</p>
                <h2>{rooms.adults}</h2>
                <p>Adults</p>
              </div>
              {openDropdown === "rooms" && (
                <ul className="dropdown">
                  <li onClick={() => setRooms({ rooms: 1, adults: 2 })}>1 Room, 2 Adults</li>
                  <li onClick={() => setRooms({ rooms: 2, adults: 4 })}>2 Rooms, 4 Adults</li>
                  <li onClick={() => setRooms({ rooms: 3, adults: 6 })}>3 Rooms, 6 Adults</li>
                </ul>
              )}
            </div>

            <div className="mytravellers">
              <p onClick={() => toggleDropdown("price")}>
                Price Per Night<i className="fa-solid fa-angle-down"></i>
              </p>
              <div className="myr_date">
                <h2>{price}</h2>
              </div>
              {openDropdown === "price" && (
                <ul className="dropdown">
                  <li onClick={() => setPrice("₹0-₹1500")}>₹0-₹1500</li>
                  <li onClick={() => setPrice("₹1500-₹2500")}>₹1500-₹2500</li>
                  <li onClick={() => setPrice("₹2500-₹5000")}>₹2500-₹5000</li>
                </ul>
              )}
            </div>
          </div>

          <div className="recomand">
            Trending Search:{" "}
            <a href="/">NewYork, United States</a>
            <a href="/">Mumbai, India</a>
            <a href="/">London, United Kingdom</a>
          </div>
        </div>
      </div>
      <div className="mysearch" style={{ cursor: "pointer" }}>
        <h2>SEARCH</h2>
      </div>
    </div>

  );
};

export default Hotels;
