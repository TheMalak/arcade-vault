"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "../context/AppContext";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useApp();

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  const handleSignOut = () => {
    logout();
    router.push("/");
  };

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo">
          <div className="logo-mark"></div>
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          <Link href="/" className={isActive("/") ? "active" : ""}>
            Inicio
          </Link>
          <Link href="/games" className={isActive("/games") ? "active" : ""}>
            Biblioteca
          </Link>
          <Link href="/salon" className={isActive("/salon") ? "active" : ""}>
            Salón de la Fama
          </Link>
          <span className="nav-link-disabled" style={{ padding: "10px 14px", fontFamily: "var(--pixel)", fontSize: "9px", letterSpacing: "0.16em", color: "var(--ink-faint)", cursor: "not-allowed" }}>
            Acerca de
          </span>
        </div>
        <div className="spacer"></div>
        <div className="coin-counter">
          <span className="coin"></span>
          <span>CRÉDITOS · 03</span>
        </div>
        {user ? (
          <button className="btn ghost auth-btn" onClick={handleSignOut}>
            {user.name} ▾
          </button>
        ) : (
          <Link href="/auth" className="btn auth-btn">
            Iniciar Sesión
          </Link>
        )}
        <button
          className="btn ghost hamburger"
          onClick={() => setOpen(true)}
          aria-label="Menú"
        >
          ≡
        </button>
      </nav>
 
      <div
        className={`av-mobile-backdrop${open ? " open" : ""}`}
        onClick={() => setOpen(false)}
      ></div>
      <aside className={`av-mobile-panel${open ? " open" : ""}`}>
        <div className="pixel neon-cyan" style={{ fontSize: 11, marginBottom: 16 }}>
          MENÚ
        </div>
        <Link href="/" className={isActive("/") ? "active" : ""} onClick={() => setOpen(false)}>
          Inicio
        </Link>
        <Link href="/biblioteca" className={isActive("/biblioteca") ? "active" : ""} onClick={() => setOpen(false)}>
          Biblioteca
        </Link>
        <Link href="/salon" className={isActive("/salon") ? "active" : ""} onClick={() => setOpen(false)}>
          Salón de la Fama
        </Link>
        <span style={{ padding: "14px 12px", fontFamily: "var(--pixel)", fontSize: "11px", color: "var(--ink-faint)", borderBottom: "1px dashed var(--line-2)", cursor: "not-allowed" }}>
          Acerca de
        </span>
        {user ? (
          <button
            onClick={() => {
              setOpen(false);
              handleSignOut();
            }}
            className="btn ghost text-left"
            style={{ width: "100%", justifyContent: "flex-start", padding: "14px 12px", border: "none", background: "none" }}
          >
            Cerrar Sesión
          </button>
        ) : (
          <Link href="/auth" className={isActive("/auth") ? "active" : ""} onClick={() => setOpen(false)}>
            Iniciar Sesión
          </Link>
        )}
        <div style={{ flex: 1 }}></div>
        <div className="pixel" style={{ fontSize: 9, color: "var(--ink-faint)", letterSpacing: "0.16em" }}>
          CRÉDITOS · 03
        </div>
      </aside>
    </>
  );
}
