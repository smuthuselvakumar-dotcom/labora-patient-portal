
const categories = [
  {
    icon: "🩺",
    name: "Full Body Checkup",
    description: "Complete health screening",
  },
  {
    icon: "🩸",
    name: "Diabetes",
    description: "Blood sugar monitoring",
  },
  {
    icon: "❤️",
    name: "Heart Health",
    description: "Keep your heart healthy",
  },
  {
    icon: "🦋",
    name: "Thyroid",
    description: "Thyroid function tests",
  },
  {
    icon: "🌸",
    name: "Women's Health",
    description: "Tests for every life stage",
  },
  {
    icon: "💊",
    name: "Vitamin Tests",
    description: "Check essential nutrients",
  },
];

export default function HealthCategories() {
  return (
    <section className="health-categories">
      <div className="section-heading">
        <span>Explore Categories</span>
        <h2>Health Check Categories</h2>
        <p>Find the right tests for your health needs.</p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.name}>
            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>
            <p>{category.description}</p>

            <span className="category-arrow">→</span>
          </div>
        ))}
      </div>
    </section>
  );
}
