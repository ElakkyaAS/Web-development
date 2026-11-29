import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import "./App.css";
import Footer from "./components/Footer";

const matches = [
    {
        id: 1,
        matchName: "CSK vs MI",
        date: "March 1, 2026",
        venue: "Chennai",
        time: "7:30 PM",
        generalPrice: 500,
        premiumPrice: 1500,
        vipPrice: 3000
    },
    {
        id: 2,
        matchName: "RCB vs KKR",
        date: "March 2, 2026",
        venue: "Bengaluru",
        time: "7:30 PM",
        generalPrice: 600,
        premiumPrice: 1800,
        vipPrice: 3500
    }
];

function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <section id="about" className="about-section">
    <h2>About IPL 2026</h2>
   

    <h3>Popular Teams</h3>
    <ul>
        <li>Chennai Super Kings (CSK)</li>
        <li>Mumbai Indians (MI)</li>
        <li>Royal Challengers Bengaluru (RCB)</li>
        <li>Kolkata Knight Riders (KKR)</li>
    </ul>

    <h3>Popular Venues</h3>
    <ul>
        <li>M. A. Chidambaram Stadium, Chennai</li>
        <li>Wankhede Stadium, Mumbai</li>
        <li>M. Chinnaswamy Stadium, Bengaluru</li>
    </ul>
</section>

            <section id="matches">
                <h2>IPL Match Schedule</h2>

                <div className="match-grid">
                 {matches.map((match) => (
                    <MatchCard
                    key={match.id}
                    matchName={match.matchName}
                    date={match.date}
                    venue={match.venue}
                    time={match.time}
                    generalPrice={match.generalPrice}
                    premiumPrice={match.premiumPrice}
                    vipPrice={match.vipPrice}
                    />
                    ))}
                </div>
            </section>
        <Footer />
        </>
    );
}

export default App;