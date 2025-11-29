"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function NavBar() {
  const { isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <nav className="site-nav">
      <div className="container nav-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Link href="/" className="nav-brand">
            DemoApp
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            aria-expanded={open}
            aria-label="Toggle navigation"
            onClick={() => setOpen((s) => !s)}
            className="nav-toggle"
          >
            ☰
          </button>

          <div className={`nav-links ${open ? "show" : ""}`} role="menu">
            <Link href="/" className="nav-link">
              Home
            </Link>
            <Link href="/products" className="nav-link">
              Products
            </Link>
            <Link href="/about" className="nav-link">
              About
            </Link>
            <Link href="/todo" className="nav-link">
              Todo
            </Link>

            {isAuthenticated ? (
              <button className="nav-link btn-ghost" onClick={logout}>
                Logout
              </button>
            ) : (
              <>
                <Link href="/signup" className="nav-link">
                  Signup
                </Link>
                <Link href="/login" className="nav-link">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
