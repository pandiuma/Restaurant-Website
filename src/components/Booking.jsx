export default function Booking() {
    return (
        <section className="booking">
            <h2>Book a Table</h2>
            <form>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Email" required />
                <input type="date" required />
                <input type="time" required />
                <input type="number" placeholder="Guests" required />
                <button type="submit">Reserve Now</button>
            </form>
        </section>
    )
}