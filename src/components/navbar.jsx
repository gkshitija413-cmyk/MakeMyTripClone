const Nav = ({ onLoginClick, onLanguageClick }) => {
  return (
    <div className="myheader">
      <div className="mylogo">
        <img
          src="https://promos.makemytrip.com/Growth/Images/1x/mmt_dt_top_icon.png"
          alt="MakeMyTrip Logo"
        />
      </div>

      <div className="mylist_your_property" style={{ cursor: "pointer" }}>
        <div className="mymenu_logo">
          <i className="fa-solid fa-house-user" style={{ color: '#FFD43B' }}></i>
        </div>
        <div className="mywrite">
          <h5>List your property</h5>
          <p>Grow your business!</p>
        </div>
      </div>

      <div className="myintroducing_myBiz" style={{ cursor: "pointer" }}>
        <div className="mymenu_logo">
          <i className="fa-solid fa-briefcase" style={{ color: '#d51010' }}></i>
        </div>
        <div className="mywrite">
          <h5>Introducing myBiz</h5>
          <p>Business Travel Solution</p>
        </div>
      </div>

      <div className="mymy_trip" style={{ cursor: "pointer" }}>
        <div className="mymenu_logo">
          <i className="fa-solid fa-suitcase-rolling" style={{ color: '#FFD43B' }}></i>
        </div>
        <div className="mywrite">
          <h5>My Trip</h5>
          <p>Manage your bookings</p>
        </div>
      </div>

      {/* 🔹 when clicked, call onLoginClick from App */}
      <div className="mylogin" style={{ cursor: "pointer" }} onClick={onLoginClick}>
        <div className="mylogin_logo"><i className="fa-solid fa-circle-user"></i></div>
        <div className="mywrite"><h5>Login or Create Account</h5></div>
        <div className="myarrow"><i className="fa-solid fa-angle-down"></i></div>
      </div>

      <div className="myinr_english" style={{ cursor: "pointer" }} onClick={onLanguageClick}>
        <div className="myflag">
          <img 
            src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg" 
            alt="India Flag" 
            style={{ width: "24px", height: "16px" }}
          />
        </div>
        <div className="mywrite"><h5>INR | English</h5></div>
        <div className="myarrow"><i className="fa-solid fa-angle-down"></i></div>
      </div>
    </div>
  )
}

export default Nav
