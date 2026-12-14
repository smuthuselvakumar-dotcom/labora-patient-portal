
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./login.module.css";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [emailOrMobile, setEmailOrMobile] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    emailOrMobile: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [returnUrl, setReturnUrl] = useState("/");

  useEffect(() => {
    const requestedUrl = new URLSearchParams(window.location.search).get("returnUrl");

    if (
      requestedUrl?.startsWith("/") &&
      !requestedUrl.startsWith("//")
    ) {
      setReturnUrl(requestedUrl);
    }
  }, []);

  const validateForm = () => {
    const newErrors = {
      emailOrMobile: "",
      password: "",
    };

    const identifier = emailOrMobile.trim();

    if (!identifier) {
      newErrors.emailOrMobile = "Email or mobile number is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const mobileRegex = /^[6-9]\d{9}$/;

      if (
        !emailRegex.test(identifier) &&
        !mobileRegex.test(identifier)
      ) {
        newErrors.emailOrMobile =
          "Enter a valid email address or 10-digit mobile number.";
      }
    }

    if (!password.trim()) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return !newErrors.emailOrMobile && !newErrors.password;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    setTimeout(() => {
      const profileName = emailOrMobile.includes("@")
        ? emailOrMobile.split("@")[0]
        : "User";

      const user = {
        name: profileName.charAt(0).toUpperCase() + profileName.slice(1),
        emailOrMobile: emailOrMobile.trim(),
      };

      localStorage.setItem("laboraUser", JSON.stringify(user));

      window.dispatchEvent(new Event("labora-auth-change"));
      
      router.replace(returnUrl);
    }, 800);
  };

  return (
    <main className={styles.loginPage}>
      <div className={styles.loginCard}>
        {/* Left Section */}
        <section className={styles.welcomeSection}>
          <Link href="/" className={styles.logo}>
            <img
              src="/images/brand-logo.png"
              alt="Labora"
              width={160}
              height={70}
            />
          </Link>

          <h1>Your Health,<br />Our Priority</h1>

          <p>
            Book lab tests easily, choose trusted laboratories
            and manage your health records in one place.
          </p>

          <div className={styles.welcomeIllustration}>
            <span>🩺</span>
            <span>🧪</span>
            <span>❤️</span>
          </div>
        </section>

        {/* Right Section */}
        <section className={styles.formSection}>
          <h2>Welcome Back!</h2>
          <p className={styles.subtitle}>
            Login to continue to your Labora account.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.formGroup}>
              <label htmlFor="emailOrMobile">
                Email or Mobile Number
              </label>

              <input
                id="emailOrMobile"
                type="text"
                placeholder="Enter email or mobile number"
                autoComplete="username"
                value={emailOrMobile}
                onChange={(e) => {
                  setEmailOrMobile(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    emailOrMobile: "",
                  }));
                }}
                aria-invalid={!!errors.emailOrMobile}
                aria-describedby={
                  errors.emailOrMobile ? "identifier-error" : undefined
                }
              />

              {errors.emailOrMobile && (
                <p id="identifier-error" className={styles.errorMessage}>
                  {errors.emailOrMobile}
                </p>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password">Password</label>

              <div className={styles.passwordWrapper}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      password: "",
                    }));
                  }}
                  aria-invalid={!!errors.password}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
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

              {errors.password && (
                <p id="password-error" className={styles.errorMessage}>
                  {errors.password}
                </p>
              )}
            </div>

            <div className={styles.formOptions}>
              <label className={styles.rememberMe}>
                <input type="checkbox" />
                Remember me
              </label>

              <Link href="/forgot-password">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className={styles.loginButton}
              disabled={isLoading}
            >
              {isLoading ? "Please wait..." : "Login"}
            </button>
          </form>

          <p className={styles.signupText}>
            Don't have an account?{" "}
            <Link href={`/signup?returnUrl=${encodeURIComponent(returnUrl)}`}>
              Sign Up
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
