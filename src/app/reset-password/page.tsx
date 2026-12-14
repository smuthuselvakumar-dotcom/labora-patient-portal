
"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./reset-password.module.css";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <main className={styles.resetPage}>
      <div className={styles.resetCard}>
        <section className={styles.welcomeSection}>
          <Link href="/" className={styles.logo}>
            <img
              src="/images/brand-logo.png"
              alt="Labora"
              width={160}
              height={70}
            />
          </Link>

          <h1>Create a New Password</h1>
          <p>
            Choose a strong password to keep your Labora account safe and
            secure.
          </p>
        </section>

        <section className={styles.formSection}>
          <h2>Reset Password</h2>
          <p className={styles.subtitle}>
            Your OTP has been verified. Please enter your new password.
          </p>

          <form>
            <div className={styles.formGroup}>
              <label htmlFor="password">New Password</label>
              <div className={styles.passwordWrapper}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <img
                    src={
                      showPassword
                        ? "/icons/eye.svg"
                        : "/icons/eye-off.svg"
                    }
                    alt=""
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <div className={styles.passwordWrapper}>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  <img
                    src={
                      showConfirmPassword
                        ? "/icons/eye.svg"
                        : "/icons/eye-off.svg"
                    }
                    alt=""
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <button type="submit" className={styles.submitButton}>
              Reset Password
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
