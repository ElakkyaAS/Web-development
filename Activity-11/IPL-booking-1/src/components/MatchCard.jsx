
function MatchCard({ match, onBook }) {
    return (
        <div className="match-card">
            <h3>{match.team1} vs {match.team2}</h3>
            <p>Date: {match.date}</p>
            <p>Venue: {match.venue}</p>

            <h4>Ticket Price</h4>
            <p>₹{match.price}</p>
            <p>Available Seats: {match.available_seats}</p>

            <button onClick={() => onBook(match)}>
    Book Tickets
</button>
        </div>
    );
}

export default MatchCard;
