const Insurance = () => {
    return (
        <div>
            <div className="ops1">
                <div className="mydetail">
                    <div className="insurance-wrapper">
                        <div className="insurance-left">
                            <h2 className="insurance-heading">
                                International Travel + Medical Insurance & Assistance
                            </h2>

                            <div className="insurance-highlight">
                                <img
                                    src="https://tripmoneycmsimgak.mmtcdn.com/img/Shield_318917abc7.svg"
                                    width="12"
                                    height="16"
                                    alt="shield"
                                />
                                <span>99% Claim settlement ratio</span>
                            </div>

                            <div className="insurance-offers">
                                <div className="offer-item">
                                    <div className="offer-icon">
                                        <img
                                            src="https://tripmoneycmsimgak.mmtcdn.com/img/Luggage_Shield_a9baed13b4.svg"
                                            width="48"
                                            height="48"
                                            alt="insurance"
                                        />
                                    </div>
                                    <div className="offer-content">
                                        <h5>Comprehensive travel + medical insurance by Tata AIG</h5>
                                        <p>
                                            Insurance policies covering country-specific visa requirements<br />
                                            and Schengen Visa Compliant plans.
                                        </p>
                                    </div>
                                </div>

                                <div className="offer-item">
                                    <div className="offer-icon">
                                        <img
                                            src="https://tripmoneycmsimgak.mmtcdn.com/img/Frame_28172_1334b15b87.svg"
                                            width="48"
                                            height="48"
                                            alt="assistance"
                                        />
                                    </div>
                                    <div className="offer-content">
                                        <h5>Global ON-TRIP Assistance for Travel & Medical Needs</h5>
                                        <p>
                                            24/7 call and on-ground support for ambulance, medical<br />
                                            consultation, baggage loss/delay, lost baggage recovery and more
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="insurance-right">
                            <div className="orders-link">
                                <a href="#">My Orders</a>
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 22 14"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M1 6.86518L21 6.86182" stroke="#008CFF" strokeWidth="2" strokeLinecap="round" />
                                    <path
                                        d="M14.8595 13L20.2086 7.65621C20.5731 7.29196 20.5731 6.70132 20.2075 6.33707L14.8595 1"
                                        stroke="#008CFF"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>

                            <div className="discount-banner">
                                <img
                                    src="https://tripmoneycmsimgak.mmtcdn.com/img/insurance_offers_48x48_88kb_b676b13a81.gif"
                                    width="24"
                                    height="24"
                                    alt="discount"
                                />
                                <div>
                                    <span className="discount-title">Upto 40% Lesser Insurance Premium</span>
                                    <span className="discount-subtitle">Also use wallet balance to pay</span>
                                </div>
                            </div>

                            <div className="destination-section">
                                <h5>Travel Destination</h5>
                                <p>You can select multiple destinations</p>
                                <span className="popular-label">Popular Destination</span>
                                <div className="popular-destinations">
                                    {["Thailand", "UAE", "USA", "Singapore", "Europe"].map((country, idx) => (
                                        <div className="destination-item" key={idx}>
                                            <input type="checkbox" id={country} />
                                            <label htmlFor={country}>{country}</label>
                                        </div>
                                    ))}
                                    <div className="other-country">
                                        <img
                                            src="https://tripmoneycmsimgak.mmtcdn.com/img/Search_Icon_ffe4fbfcc2.svg"
                                            width="24"
                                            height="24"
                                            alt="search"
                                        />
                                        <span>Other Country</span>
                                    </div>
                                </div>
                            </div>

                            <div className="date-section">
                                <span className="section-label">TRAVEL DATE</span>
                                <div className="date-range">
                                    <span>27 Aug '25</span> <span>-to-</span> <span>31 Aug '25</span>
                                </div>
                            </div>

                            <div className="traveller-section">
                                <span className="section-label">TRAVELLERS</span>
                                <span className="note">Senior citizens above 70yrs are not covered</span>
                                <div className="counter">
                                    <button>-</button>
                                    <span>01</span>
                                    <button>+</button>
                                </div>
                            </div>

                            <div className="special-plans">
                                <p>SPECIAL PLANS (OPTIONAL)</p>
                                <div className="tags">
                                    <div className="tag">Regular</div>
                                    <div className="tag student">
                                        Student
                                        <img
                                            src="https://tripmoneycmsimgak.mmtcdn.com/img/new_tag_animated_bc2a058038.gif"
                                            width="30"
                                            height="14"
                                            alt="new"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button className="view-plans-btn">VIEW PLANS</button>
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

export default Insurance;
