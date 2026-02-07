const menuItems = [
    { name: "Margherita Pizza", price: "₹1200" },
    { name: "Pasta Alfredo", price: "₹400" },
    { name: "Grilled Chicken", price: "₹500" },
    { name: "Chocolate Dessert", price: "₹200" }
]

export default function Menu() {
    return (
        <section className="menu">
            <h2>Our Menu</h2>
            <div className="menu-grid">
                {menuItems.map((item, index) => (
                    <div className="menu-card" key={index}>
                        <h3>{item.name}</h3>
                        <p>{item.price}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}