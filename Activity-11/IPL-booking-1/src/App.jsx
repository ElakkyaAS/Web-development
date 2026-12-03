import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MatchCard from "./components/MatchCard";
import Footer from "./components/Footer";
import { supabase } from "./supabase";
import "./App.css";



function App() {
    const [matches, setMatches] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    fetchMatches();

    const channel = supabase
        .channel("matches-changes")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "matches"
            },
            () => {
                fetchMatches();
            }
        )
        .subscribe();

    return () => {
        supabase.removeChannel(channel);
    };
}, []);

async function fetchMatches() {
    const { data, error } = await supabase
        .from("matches")
        .select("*");

    if (error) {
        console.error("Error fetching matches:", error);
    } else {
        setMatches(data);
        console.log("Matches received:", data);
    }

    setLoading(false);
}
async function bookTickets(match) {
    const userName = prompt("Enter your name:");
    if (!userName) return;

    const tickets = Number(prompt("Enter number of tickets:"));

    if (!Number.isInteger(tickets) || tickets <= 0) {
        alert("Please enter a valid number of tickets.");
        return;
    }

    if (tickets > match.available_seats) {
        alert("Not enough seats available.");
        return;
    }

    const totalPrice = tickets * match.price;

    const { error } = await supabase
        .from("bookings")
        .insert([{
            match_id: match.id,
            user_name: userName,
            match_title: `${match.team1} vs ${match.team2}`,
            tickets: tickets,
            total_price: totalPrice
        }]);

    if (error) {
    console.error("Booking error:", error);
    alert("Booking failed. Please try again.");
    return;
}

const { error: updateError } = await supabase
    .from("matches")
    .update({
        available_seats: match.available_seats - tickets
    })
    .eq("id", match.id);

if (updateError) {
    console.error("Seat update error:", updateError);
    alert("Booking was saved, but available seats could not be updated.");
    return;
}

alert("Booking saved successfully!");
fetchMatches();
}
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
    {loading ? (
        <p>Loading matches...</p>
    ) : matches.length > 0 ? (
        matches.map((match) => (
            <MatchCard
    key={match.id}
    match={match}
    onBook={bookTickets}
/>
        ))
    ) : (
        <p>No matches available.</p>
    )}
</div>
            </section>
        <Footer />
        </>
    );
}

export default App;