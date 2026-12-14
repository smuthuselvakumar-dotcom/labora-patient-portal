
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

type LaboraUser = {
  name: string;
  emailOrMobile: string;
};

export default function Header() {
  const [returnUrl, setReturnUrl] = useState("/");
  const [user, setUser] = useState<LaboraUser | null>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentUrl =
      window.location.pathname +
      window.location.search +
      window.location.hash;

    setReturnUrl(currentUrl);

    const syncUser = () => {
      const storedUser = localStorage.getItem("laboraUser");

      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem("laboraUser");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    syncUser();

    window.addEventListener("labora-auth-change", syncUser);
    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener("labora-auth-change", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setShowProfileMenu(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("laboraUser");
    window.dispatchEvent(new Event("labora-auth-change"));
    setShowProfileMenu(false);
  };

  const authUrl = `/login?returnUrl=${encodeURIComponent(returnUrl)}`;

  return (
    <header className="site-header">
      <div className="header-container">

        {/* Logo */}
        <Link href="/" className="brand-logo">
          <img
            src="/images/brand-logo.png"
            alt="Labora logo"
            width={200}
            height={100}
            className="header-logo"
          />
        </Link>

        {/* Location */}
        <button className="location-selector">
          <span>⌖</span>
          <span>
            <small>Your Location</small>
            <strong>Select Location</strong>
          </span>
          <span>⌄</span>
        </button>

        {/* Search */}
        <div className="header-search">
          <input
            type="text"
            placeholder="Search for labs, tests, health packages and more"
          />
          <button aria-label="Search" className="search-button">
            🔍
          </button>
        </div>

        {/* Actions */}
        <nav className="header-actions">
          {user ? (
            <div className="profile-container" ref={profileRef}>
              <button
                type="button"
                className="profile-button"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                aria-expanded={showProfileMenu}
              >
                <span className="profile-icon">👤</span>
                <span>{user.name}</span>
                <span className="profile-chevron"></span>
              </button>

              {showProfileMenu && (
                <div className="profile-dropdown">
                  <div className="profile-details">
                    <strong>{user.name}</strong>
                    <small>{user.emailOrMobile}</small>
                  </div>

                  <Link
                    href="/my-account"
                    className="profile-menu-link"
                    onClick={() => setShowProfileMenu(false)}
                  >
                    <span>👤</span>
                    My Account
                  </Link>

                  <button
                    type="button"
                    className="logout-button"
                    onClick={handleLogout}
                  >
                    <span>↪</span>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href={authUrl} className="account-link">
                <span>👤</span>
                Account
            </Link>
          )}

          <Link href="/cart" className="cart-link">
            🛒 Cart
            <span className="cart-count">0</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
