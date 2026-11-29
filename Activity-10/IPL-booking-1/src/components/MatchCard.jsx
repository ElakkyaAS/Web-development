function MatchCard(props) {
    return (
        <div className="match-card">
            <h3>{props.matchName}</h3>
            <p>Date: {props.date}</p>
            <p>Venue: {props.venue}</p>
            <p>Time: {props.time}</p>

            <h4>Ticket Prices</h4>
            <p>General: ₹{props.generalPrice}</p>
            <p>Premium: ₹{props.premiumPrice}</p>
            <p>VIP: ₹{props.vipPrice}</p>

            <button>Book Tickets</button>
        </div>
    );
}

export default MatchCard;