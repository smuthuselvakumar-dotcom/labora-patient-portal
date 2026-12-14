
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import styles from "./verify-otp.module.css";

export default function VerifyOtpPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedOtp = [...otp];
    updatedOtp[index] = digit;
    setOtp(updatedOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pastedDigits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6)
      .split("");

    if (!pastedDigits.length) return;

    const updatedOtp = [...otp];

    pastedDigits.forEach((digit, index) => {
      updatedOtp[index] = digit;
    });

    setOtp(updatedOtp);

    const nextIndex = Math.min(pastedDigits.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  return (
    <main className={styles.otpPage}>
      <div className={styles.otpCard}>
        <section className={styles.welcomeSection}>
          <Link href="/" className={styles.logo}>
            <img
              src="/images/brand-logo.png"
              alt="Labora"
              width={160}
              height={70}
            />
          </Link>

          <h1>One More Step!</h1>
          <p>
            Verify your identity to continue resetting your password.
            Your account security matters to us.
          </p>
        </section>

        <section className={styles.formSection}>
          <div className={styles.otpIcon}>✉</div>

          <h2>OTP Verification</h2>
          <p className={styles.subtitle}>
            We've sent a verification code to your registered email address or
            mobile number.
          </p>

          <form>
            <div className={styles.otpInputs}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    inputRefs.current[index] = element;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  aria-label={`OTP digit ${index + 1}`}
                  required
                />
              ))}
            </div>

            <button type="submit" className={styles.submitButton}>
              Verify OTP
            </button>
          </form>

          <p className={styles.resendText}>
            Didn't receive the code? <button type="button">Resend OTP</button>
          </p>

          <p className={styles.backToLogin}>
            <Link href="/forgot-password">Change email or mobile number</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
