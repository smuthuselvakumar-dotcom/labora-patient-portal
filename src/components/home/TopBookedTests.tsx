
const tests = [
  {
    id: 1,
    name: "Complete Blood Count (CBC)",
    lab: "ABC Diagnostics",
    branch: "T. Nagar, Chennai",
    parameters: "24 Parameters",
    price: 450,
    mrp: 600,
    discount: "25% OFF",
  },
  {
    id: 2,
    name: "Thyroid Profile",
    lab: "HealthFirst Labs",
    branch: "Velachery, Chennai",
    parameters: "3 Parameters",
    price: 350,
    mrp: 500,
    discount: "30% OFF",
  },
  {
    id: 3,
    name: "HbA1c",
    lab: "ABC Diagnostics",
    branch: "Anna Nagar, Chennai",
    parameters: "1 Parameter",
    price: 400,
    mrp: 550,
    discount: "27% OFF",
  },
  {
    id: 4,
    name: "Vitamin D",
    lab: "Prime Diagnostics",
    branch: "Adyar, Chennai",
    parameters: "Vitamin D Total",
    price: 700,
    mrp: 900,
    discount: "22% OFF",
  },
  {
    id: 5,
    name: "Lipid Profile",
    lab: "HealthFirst Labs",
    branch: "Velachery, Chennai",
    parameters: "8 Parameters",
    price: 500,
    mrp: 700,
    discount: "29% OFF",
  },
  {
    id: 6,
    name: "Liver Function Test (LFT)",
    lab: "Prime Diagnostics",
    branch: "Adyar, Chennai",
    parameters: "11 Parameters",
    price: 650,
    mrp: 850,
    discount: "24% OFF",
  },
];

export default function TopBookedTests() {
  return (
    <section className="top-booked-tests">
      <div className="section-heading">
        <span>Popular Tests</span>
        <h2>Top Booked Lab Tests</h2>
        <p>Explore frequently booked tests from trusted diagnostic labs.</p>
      </div>

      <div className="test-grid">
        {tests.map((test) => (
          <div className="test-card" key={test.id}>
            <div className="test-card-top">
              <span className="test-discount">{test.discount}</span>
              <span className="test-icon">🧪</span>
            </div>

            <h3>{test.name}</h3>

            <div className="test-lab-info">
              <strong>{test.lab}</strong>
              <span>📍 {test.branch}</span>
            </div>

            <p className="test-parameters">{test.parameters}</p>

            <div className="test-card-bottom">
              <div className="test-price">
                <strong>₹{test.price}</strong>
                <del>₹{test.mrp}</del>
              </div>

              <button className="test-add-button">Add +</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
