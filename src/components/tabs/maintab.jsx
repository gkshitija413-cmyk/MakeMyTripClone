import { useNavigate } from "react-router-dom";
const Maintab = () => {
    const navigate = useNavigate();
    return (
        <div className="myopt" >
            <div className="myf myops1" onClick={() => navigate("/flights")}>
                <div className="myi"><i className="fa-solid fa-plane-departure"></i></div>
                <div className="mywrite"><h5>Flight</h5></div>
            </div>

            <div className="myf myops2" onClick={() => navigate("/hotels")}>
                <div className="myi"><i className="fa-solid fa-hotel"></i></div>
                <div className="mywrite"><h5>Hotels</h5></div>
            </div>

            <div className="myf myops3" onClick={() => navigate("/homestays")}>
                <div className="myi"><i className="fa-solid fa-house"></i></div>
                <div className="mywrite"><h5>Homestays & Villas</h5></div>
            </div>

            <div className="myf myops4" onClick={() => navigate("/holidays")}>
                <div className="myi"><i className="fa-solid fa-umbrella-beach"></i></div>
                <div className="mywrite"><h5>Holiday Packages</h5></div>
            </div>

            <div className="myf myops5" onClick={() => navigate("/trains")}>
                <div className="myi"><i className="fa-solid fa-train-tram"></i></div>
                <div className="mywrite"><h5>Trains</h5></div>
            </div>

            <div className="myf myops6" onClick={() => navigate("/buses")}>
                <div className="myi"><i className="fa-solid fa-bus"></i></div>
                <div className="mywrite"><h5>Buses</h5></div>
            </div>

            <div className="myf myops7"  onClick={() => navigate("/cabs")}>
                <div className="myi"><i className="fa-solid fa-taxi"></i></div>
                <div className="mywrite"><h5>Cabs</h5></div>
            </div>

            <div className="myf myops8" onClick={() => navigate("/visa")}>
                <div className="myi"><i className="fa-solid fa-book"></i></div>
                <div className="mywrite"><h5>Visa</h5><div className="mynew"></div></div>
            </div>

            <div className="myf myops9" onClick={() => navigate("/forex")}>
                <div className="myi"><i className="fa-solid fa-money-bill-wave"></i></div>
                <div className="mywrite"><h5>Forex Card & Currency</h5></div>
            </div>

            <div className="myf myops10" onClick={() => navigate("/insurance")}>
                <div className="myi"><i className="fa-brands fa-fantasy-flight-games"></i></div>
                <div className="mywrite"><h5>Travel Insurance</h5></div>
            </div>
        </div>
    )
}

export default Maintab
