import n1 from '../assets/n1.jpeg';
import n2 from '../assets/n2.jpeg';
import n3 from '../assets/n3.jpeg';
import n4 from '../assets/n4.jpeg';
import n5 from '../assets/n5.jpeg';
import n6 from '../assets/n6.jpeg';
import n7 from '../assets/n7.jpeg';
import n8 from '../assets/n8.jpeg';
import n9 from '../assets/n9.jpeg';

const Landing = () => {
    return (
        <div className="landingContainer">
            <div className="first">
                <div className="myland"><div className="imgf"><img src={n1} alt="Goa" /></div><div className="containimg"><h2>Goa</h2><p>Homestays - Villas & Apts</p></div></div>
                <div className="myland"><div className="imgf"><img src={n2} alt="Mukteshwar" /></div><div className="containimg"><h2>Mukteshwar</h2><p>Homestays - Villas & Apts</p></div></div>
                <div className="myland"><div className="imgf"><img src={n3} alt="Kasol" /></div><div className="containimg"><h2>Kasol</h2><p>Homestays - Villas & Apts</p></div></div>
            </div>
            <div className="second">
                <div className="myland"><div className="imgf"><img src={n4} alt="Mumbai" /></div><div className="containimg"><h2>Mumbai</h2><p>Homestays - Villas & Apts</p></div></div>
                <div className="myland"><div className="imgf"><img src={n5} alt="Gokarna" /></div><div className="containimg"><h2>Gokarna</h2><p>Homestays - Villas & Apts</p></div></div>
                <div className="myland"><div className="imgf"><img src={n6} alt="Malvan" /></div><div className="containimg"><h2>Malvan</h2><p>Homestays - Villas & Apts</p></div></div>
            </div>
            <div className="third">
                <div className="myland"><div className="imgf"><img src={n7} alt="Delhi" /></div><div className="containimg"><h2>Delhi</h2><p>Homestays - Villas & Apts</p></div></div>
                <div className="myland"><div className="imgf"><img src={n8} alt="Coonoor" /></div><div className="containimg"><h2>Coonoor</h2><p>Homestays - Villas & Apts</p></div></div>
                <div className="myland"><div className="imgf"><img src={n9} alt="Jibhi" /></div><div className="containimg"><h2>Jibhi</h2><p>Homestays - Villas & Apts</p></div></div>
            </div>
        </div>
    );
};

export default Landing;
