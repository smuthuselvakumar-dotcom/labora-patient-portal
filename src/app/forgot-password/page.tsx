
import Link from "next/link";
import styles from "./forgot-password.module.css";

export default function ForgotPasswordPage() {
  return (
    <main className={styles.forgotPage}>
      <div className={styles.forgotCard}>
        <section className={styles.welcomeSection}>
          <Link href="/" className={styles.logo}>
            <img
              src="/images/brand-logo.png"
              alt="Labora"
              width={160}
              height={70}
            />
          </Link>

          <h1>Forgot Your Password?</h1>
          <p>
            Don't worry! It happens. Enter your registered email address or
            mobile number, and we'll help you reset your password.
          </p>
        </section>

        <section className={styles.formSection}>
          <h2>Reset Password</h2>
          <p className={styles.subtitle}>
            Enter your registered email or mobile number to receive an OTP.
          </p>

          <form>
            <div className={styles.formGroup}>
              <label htmlFor="identifier">Email Address or Mobile Number</label>
              <input
                id="identifier"
                type="text"
                placeholder="Enter email or mobile number"
                autoComplete="username"
                required
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Send OTP
            </button>
          </form>

          <p className={styles.backToLogin}>
            Remember your password? <Link href="/login">Back to Login</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
