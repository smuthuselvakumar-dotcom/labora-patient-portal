
const packages = [
  {
    id: 1,
    name: "Complete Full Body Checkup",
    lab: "ABC Diagnostics",
    branch: "T. Nagar, Chennai",
    tests: "65 Tests Included",
    price: 1499,
    mrp: 2499,
    discount: "40% OFF",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Advanced Health Checkup",
    lab: "HealthFirst Labs",
    branch: "Velachery, Chennai",
    tests: "80 Tests Included",
    price: 1999,
    mrp: 2999,
    discount: "33% OFF",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Basic Health Checkup",
    lab: "Prime Diagnostics",
    branch: "Adyar, Chennai",
    tests: "40 Tests Included",
    price: 999,
    mrp: 1499,
    discount: "33% OFF",
    tag: "Value Pack",
  },
];

export default function HealthPackages() {
  return (
    <section className="health-packages">
      <div className="section-heading">
        <span>Health Packages</span>
        <h2>Complete Health Checkup Packages</h2>
        <p>Choose the right health package for you and your family.</p>
      </div>

      <div className="package-grid">
        {packages.map((item) => (
          <div className="package-card" key={item.id}>
            <div className="package-card-top">
              <span className="package-tag">{item.tag}</span>
              <span className="package-discount">{item.discount}</span>
            </div>

            <div className="package-icon">🩺</div>

            <h3>{item.name}</h3>

            <div className="package-lab-info">
              <strong>{item.lab}</strong>
              <span>📍 {item.branch}</span>
            </div>

            <p className="package-tests">{item.tests}</p>

            <div className="package-price">
              <strong>₹{item.price}</strong>
              <del>₹{item.mrp}</del>
            </div>

            <div className="package-actions">
              <button className="package-details-button">
                View Details
              </button>
              <button className="package-add-button">
                Add +
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
