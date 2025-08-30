const Forex = () => {
    return (
        <div>
            <div className="ops1">
                <div className="myfdetail">
                    <div className="currency-wrapper">
                        <div className="currency-header">
                            <div className="lowest-rate">
                                <a
                                    href="https://promos.makemytrip.com/lowest-exchange-rate-tncs-170924.html"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <div className="lowest-rate-inner">
                                        <img
                                            src="https://tripmoneycmsimgak.mmtcdn.com/img/rupee_3c03082b28.svg"
                                            width="16"
                                            height="16"
                                            alt="rupee"
                                        />
                                        <p className="lowest-rate-text">Lowest Rate Guarantee</p>
                                    </div>
                                </a>
                            </div>

                            <div className="price-ticker">
                                <ul>
                                    <li>
                                        USD <span>@</span> <span className="rate">84.90</span> INR
                                    </li>
                                    <li>
                                        AED <span>@</span> <span className="rate">23.21</span> INR
                                    </li>
                                    <li>
                                        THB <span>@</span> <span className="rate">2.67</span> INR
                                    </li>
                                    <li>
                                        EUR <span>@</span> <span className="rate">98.31</span> INR
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <p className="delivery-text">
                            <span className="highlight">Door-step Delivery</span> | Across 185+ Indian cities
                        </p>

                        <div className="card-container">
                            <div className="card">
                                <div className="card-left">
                                    <img
                                        src="https://tripmoneycmsimgak.mmtcdn.com/img/new_bmf_card_714a7ae7ca.png"
                                        width="120"
                                        alt="multicurrency-card"
                                    />
                                </div>
                                <div className="card-right">
                                    <div className="card-header">
                                        <p><b>Multicurrency Card</b></p>
                                        <a href="#">GET YOUR CARD</a>
                                    </div>
                                    <div className="card-details">
                                        <span>Zero forex mark-up</span>
                                        <span>Accepted in 150+ countries</span>
                                        <span>Up to 5% more savings</span>
                                        <span>Offers & cashback</span>
                                    </div>
                                </div>
                            </div>

                            <div className="card">
                                <div className="card-left">
                                    <img
                                        src="https://tripmoneycmsimgak.mmtcdn.com/img/currency_img_small_8bc249fe6d.png"
                                        width="120"
                                        alt="foreign-currency"
                                    />
                                </div>
                                <div className="card-right">
                                    <div className="card-header">
                                        <p><b>Foreign Currency Notes</b></p>
                                        <a href="#">BUY CURRENCY</a>
                                    </div>
                                    <div className="card-details">
                                        <span>40+ currencies</span>
                                        <span>Best rates</span>
                                        <span>Genuine Notes from RBI licensed companies</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="note">
                            *Net effective rate after cashback is applied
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

export default Forex;
