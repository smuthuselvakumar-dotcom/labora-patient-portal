
const testimonials = [
  {
    id: 1,
    name: "Priya S",
    location: "Chennai",
    rating: 5,
    review:
      "Booking my health checkup was very easy. The home collection service was convenient and the experience was smooth.",
  },
  {
    id: 2,
    name: "Arun K",
    location: "Chennai",
    rating: 5,
    review:
      "I could compare test prices and choose a nearby lab. The booking process was simple and quick.",
  },
  {
    id: 3,
    name: "Divya R",
    location: "Chennai",
    rating: 4,
    review:
      "The online booking experience was convenient. I could access my test reports without visiting the lab again.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-heading">
        <span>Customer Reviews</span>
        <h2>What Our Customers Say</h2>
        <p>Experiences that inspire us to serve you better.</p>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <div className="testimonial-rating" aria-label={`${item.rating} out of 5 stars`}>
              {"★".repeat(item.rating)}
              <span>{"☆".repeat(5 - item.rating)}</span>
            </div>

            <p className="testimonial-review">"{item.review}"</p>

            <div className="testimonial-customer">
              <div className="customer-avatar">
                {item.name.charAt(0)}
              </div>

              <div>
                <h3>{item.name}</h3>
                <span>{item.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
