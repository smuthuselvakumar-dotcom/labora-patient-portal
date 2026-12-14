
"use client";

import { useEffect, useState, type FormEvent } from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import styles from "./signup.module.css";

type FormErrors = {
    fullName: string;
    email: string;
    mobile: string;
    password: string;
    confirmPassword: string;
    terms: string;
};

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [termsAccepted, setTermsAccepted] = useState(false);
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

    const [errors, setErrors] = useState<FormErrors>({
        fullName: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: "",
        terms: "",
    });

    const [isLoading, setIsLoading] = useState(false);

    const passwordChecks = [
        {
            label: "At least 8 characters",
            valid: password.length >= 8,
        },
        {
            label: "One uppercase letter (A-Z)",
            valid: /[A-Z]/.test(password),
        },
        {
            label: "One lowercase letter (a-z)",
            valid: /[a-z]/.test(password),
        },
        {
            label: "One number (0-9)",
            valid: /[0-9]/.test(password),
        },
        {
            label: "One special character (@, #, $...)",
            valid: /[^A-Za-z0-9]/.test(password),
        },
    ];

    const passwordScore = passwordChecks.filter((item) => item.valid).length;

    const passwordStrength =
        passwordScore === 5
            ? "Strong"
            : passwordScore >= 3
            ? "Medium"
            : passwordScore > 0
                ? "Weak"
                : "";

    const validateForm = () => {
        const newErrors: FormErrors = {
            fullName: "",
            email: "",
            mobile: "",
            password: "",
            confirmPassword: "",
            terms: "",
        };

        const trimmedName = fullName.trim();
        const trimmedEmail = email.trim();
        const trimmedMobile = mobile.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const mobileRegex = /^[6-9]\d{9}$/;

        if (!trimmedName) {
            newErrors.fullName = "Full name is required.";
        }

        if (!trimmedEmail) {
            newErrors.email = "Email address is required.";
        } else if (!emailRegex.test(trimmedEmail)) {
            newErrors.email = "Enter a valid email address.";
        }

        if (!trimmedMobile) {
            newErrors.mobile = "Mobile number is required.";
        } else if (!mobileRegex.test(trimmedMobile)) {
            newErrors.mobile = "Enter a valid 10-digit mobile number.";
        }

        if (!password) {
            newErrors.password = "Password is required.";
        } else if (passwordScore !== 5) {
            newErrors.password = "Please meet all password requirements.";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password.";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }

        if (!termsAccepted) {
            newErrors.terms = "Please accept the Terms & Conditions.";
        }

        setErrors(newErrors);

        return !Object.values(newErrors).some(Boolean);
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);

        // Temporary mock registration.
        // Backend registration will be connected later.
        setTimeout(() => {
            router.replace(`/login?returnUrl=${encodeURIComponent(returnUrl)}`);
        }, 800);
    };

    return (
        <main className={styles.signupPage}>
            <div className={styles.signupCard}>
                {/* Welcome Section */}
                <section className={styles.welcomeSection}>
                    <Link href="/" className={styles.logo}>
                        <img
                            src="/images/brand-logo.png"
                            alt="Labora"
                            width={160}
                            height={70}
                        />
                    </Link>

                    <h1>
                        Join Labora,<br />
                        Start Your Health Journey
                    </h1>

                    <p>
                        Create your account to book lab tests, manage
                        family members and access your health reports easily.
                    </p>

                    <div className={styles.welcomeIllustration}>
                        <span>🩺</span>
                        <span>🧪</span>
                        <span>❤️</span>
                    </div>
                </section>

                {/* Sign Up Form */}
                <section className={styles.formSection}>
                    <h2>Create Account</h2>

                    <p className={styles.subtitle}>
                        Enter your details to get started with Labora.
                    </p>

                    <form onSubmit={handleSubmit} noValidate>
                        <div className={styles.formGroup}>
                            <label htmlFor="fullName">Full Name</label>
                            <input
                                id="fullName"
                                type="text"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                value={fullName}
                                onChange={(e) => {
                                    setFullName(e.target.value);
                                    setErrors((prev) => ({ ...prev, fullName: "" }));
                                }}
                                aria-invalid={!!errors.fullName}
                                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                            />
                            {errors.fullName && (
                                <p id="fullName-error" className={styles.errorMessage}>
                                    {errors.fullName}
                                </p>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email address"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setErrors((prev) => ({ ...prev, email: "" }));
                                }}
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? "email-error" : undefined}
                            />
                            {errors.email && (
                                <p id="email-error" className={styles.errorMessage}>
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="mobile">Mobile Number</label>
                            <input
                                id="mobile"
                                type="tel"
                                placeholder="Enter your mobile number"
                                autoComplete="tel"
                                value={mobile}
                                onChange={(e) => {
                                    setMobile(e.target.value);
                                    setErrors((prev) => ({ ...prev, mobile: "" }));
                                }}
                                aria-invalid={!!errors.mobile}
                                aria-describedby={errors.mobile ? "mobile-error" : undefined}
                            />
                            {errors.mobile && (
                                <p id="mobile-error" className={styles.errorMessage}>
                                    {errors.mobile}
                                </p>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="password">Password</label>

                            <div className={styles.passwordWrapper}>
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        setErrors((prev) => ({
                                            ...prev,
                                            password: "",
                                            confirmPassword: "",
                                        }));
                                    }}
                                    aria-invalid={!!errors.password}
                                    aria-describedby={errors.password ? "password-error" : undefined}
                                    onFocus={() => setIsPasswordFocused(true)}
                                    onBlur={() => setIsPasswordFocused(false)}
                                />

                                <button
                                    type="button"
                                    className={styles.passwordToggle}
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    <img
                                        src={showPassword ? "/icons/eye.svg" : "/icons/eye-off.svg"}
                                        alt=""
                                        aria-hidden="true"
                                    />
                                </button>
                            </div>

                            {isPasswordFocused && (
                                <div className={styles.passwordGuidance}>
                                    {password && (
                                    <div className={styles.strengthSection}>
                                        <div className={styles.strengthBars}>
                                        {[1, 2, 3].map((bar) => (
                                            <span
                                            key={bar}
                                            className={
                                                passwordScore >= (bar === 1 ? 1 : bar === 2 ? 3 : 5)
                                                ? `${styles.strengthBar} ${
                                                    passwordStrength === "Weak"
                                                        ? styles.weak
                                                        : passwordStrength === "Medium"
                                                        ? styles.medium
                                                        : styles.strong
                                                    }`
                                                : styles.strengthBar
                                            }
                                            />
                                        ))}
                                        </div>

                                        <span
                                        className={`${styles.strengthLabel} ${
                                            passwordStrength === "Weak"
                                            ? styles.weakText
                                            : passwordStrength === "Medium"
                                                ? styles.mediumText
                                                : styles.strongText
                                        }`}
                                        >
                                        {passwordStrength} password
                                        </span>
                                    </div>
                                    )}

                                    <p className={styles.requirementsTitle}>
                                    Password requirements
                                    </p>

                                    <ul className={styles.requirementsList}>
                                    {passwordChecks.map((item) => (
                                        <li
                                        key={item.label}
                                        className={item.valid ? styles.requirementMet : ""}
                                        >
                                        <span>{item.valid ? "✓" : "○"}</span>
                                        {item.label}
                                        </li>
                                    ))}
                                    </ul>
                                </div>
                            )}

                            {errors.password && (
                                <p id="password-error" className={styles.errorMessage}>
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="confirmPassword">Confirm Password</label>

                            <div className={styles.passwordWrapper}>
                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value);
                                        setErrors((prev) => ({
                                            ...prev,
                                            confirmPassword: "",
                                        }));
                                    }}
                                    aria-invalid={!!errors.confirmPassword}
                                    aria-describedby={
                                        errors.confirmPassword
                                            ? "confirmPassword-error"
                                            : undefined
                                    }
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

                            {errors.confirmPassword && (
                                <p id="confirmPassword-error" className={styles.errorMessage}>
                                    {errors.confirmPassword}
                                </p>
                            )}
                        </div>

                        <label className={styles.terms}>
                            <input
                                type="checkbox"
                                checked={termsAccepted}
                                onChange={(e) => {
                                    setTermsAccepted(e.target.checked);
                                    setErrors((prev) => ({ ...prev, terms: "" }));
                                }}
                                aria-invalid={!!errors.terms}
                            />
                            <span>
                                I agree to the <Link href="/terms">Terms & Conditions</Link>
                                {" "}and <Link href="/privacy">Privacy Policy</Link>
                            </span>
                        </label>

                        {errors.terms && (
                            <p className={styles.errorMessage}>{errors.terms}</p>
                        )}

                        <button
                            type="submit"
                            className={styles.signupButton}
                            disabled={isLoading}
                        >
                            {isLoading ? "Please wait..." : "Create Account"}
                        </button>
                    </form>

                    <p className={styles.loginText}>
                        Already have an account?{" "}
                        <Link href={`/login?returnUrl=${encodeURIComponent(returnUrl)}`}>
                            Login
                        </Link>
                    </p>
                </section>
            </div>
        </main>
    );
}
