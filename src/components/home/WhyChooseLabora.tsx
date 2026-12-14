
const features = [
  {
    icon: "🏥",
    title: "Trusted Labs",
    description:
      "Get tested at reliable diagnostic labs with quality service and accurate results.",
  },
  {
    icon: "🏠",
    title: "Home Collection",
    description:
      "Book convenient sample collection from the comfort of your home.",
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    description:
      "Compare transparent prices and choose the right tests for your budget.",
  },
  {
    icon: "📄",
    title: "Digital Reports",
    description:
      "Access your test reports online anytime, from anywhere.",
  },
];

export default function WhyChooseLabora() {
  return (
    <section className="why-choose-labora">
      <div className="section-heading">
        <span>Why Labora?</span>
        <h2>Your Health, Our Priority</h2>
        <p>
          We make diagnostic testing simple, convenient and reliable.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
