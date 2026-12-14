
const faqs = [
  {
    question: "How can I book a lab test?",
    answer:
      "Search for the required test, choose your preferred diagnostic lab and branch, select your collection method and appointment slot, then confirm your booking.",
  },
  {
    question: "Can I book multiple tests in one order?",
    answer:
      "Yes. You can add multiple tests to one booking, provided they are available at the same organization and branch and share the same appointment slot and collection method.",
  },
  {
    question: "Is home sample collection available?",
    answer:
      "Yes. You can choose home sample collection wherever the selected lab offers this service. Select your address and an available appointment slot.",
  },
  {
    question: "Can I book tests for family members?",
    answer:
      "Yes. Log in to your account and add your saved family members to the booking. You can book for up to three members, including yourself.",
  },
  {
    question: "How can I access my test reports?",
    answer:
      "Once the lab publishes your reports, you can access them online through your Labora account.",
  },
  {
    question: "Can I cancel or reschedule my booking?",
    answer:
      "You can request cancellation or rescheduling through your booking details, subject to the selected lab's booking policies and applicable time limits.",
  },
];

export default function FAQ() {
  return (
    <section className="faq-section">
      <div className="section-heading">
        <span>FAQs</span>
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about Labora.</p>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details className="faq-item" key={index}>
            <summary>
              <span>{faq.question}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </summary>

            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
