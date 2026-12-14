
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <img
              src="/images/favicon.png"
              alt="Labora logo"
              width={200}
              height={100}
              className="footer-logo-icon"
            />
            <span>Labora</span>
          </Link>

          <p className="footer-tagline">
            Your Health, Our Priority
          </p>

          <p className="footer-description">
            Making diagnostic testing simple, convenient and accessible
            for everyone.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/health-packages">Health Packages</Link>
          <Link href="/tests">Popular Tests</Link>
          <Link href="/about">About Us</Link>
        </div>

        {/* Customer Support */}
        <div className="footer-column">
          <h3>Customer Support</h3>
          <Link href="/contact">Contact Us</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/booking-help">Booking Help</Link>
        </div>

        {/* Legal */}
        <div className="footer-column">
          <h3>Legal</h3>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms & Conditions</Link>
          <Link href="/refund-policy">Refund Policy</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Labora. All rights reserved.</p>

        <div className="footer-social">
          <span>Follow us:</span>
          <a href="#" aria-label="Facebook">Facebook</a>
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="LinkedIn">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
