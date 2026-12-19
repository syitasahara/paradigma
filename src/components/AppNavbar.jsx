import React, { useState } from "react";
import { Button, Offcanvas } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { KEYS, ROLES, getPermissions } from "../utils/paradigmaStore";
import SidebarIcon from "./SidebarIcon";
import logoIcon from "../assets/logo-icon.png";
import paradigmaText from "../assets/paradigma-text.png";

function SidebarContent({ onNavigate, onLogout, perms }) {
  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: "dashboard", show: true },
    { to: "/peserta", label: "Peserta", icon: "peserta", show: perms.canInputPeserta },
    { to: "/skrining", label: "Input Skrining", icon: "skrining", show: perms.canInputSkrining },
    { to: "/riwayat", label: "Riwayat Kunjungan", icon: "riwayat", show: perms.canInputSkrining },
    { to: "/rekap", label: "Rekap & Ekspor Data", icon: "rekap", show: perms.canViewRekapExport },
  ];

  return (
    <div className="d-flex flex-column h-100 justify-content-between">
      <div>
        <div className="px-3 pt-4 pb-3 d-flex align-items-center gap-2 border-bottom border-dark border-opacity-10">
          <img
            src={logoIcon}
            alt="Logo PARADIGMA"
            height="50"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <img
            src={paradigmaText}
            alt="PARADIGMA"
            height="50"
            style={{ objectFit: "contain" }}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <nav className="p-3 d-flex flex-column gap-1">
          {navItems
            .filter((item) => item.show)
            .map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `paradigma-side-link ${isActive ? "active" : ""}`
                }
              >
                <SidebarIcon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            ))}
        </nav>
      </div>

      <div className="p-3 border-top border-dark border-opacity-10">
        <button
          type="button"
          onClick={onLogout}
          className="paradigma-logout-btn w-100 d-flex align-items-center gap-2 px-3 py-2 rounded-3 border-0 fw-medium"
        >
          <SidebarIcon name="logout" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );
}

function AppNavbar({ children }) {
  const [showMobile, setShowMobile] = useState(false);
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
  const role = currentUser?.role || ROLES.KADER;
  const perms = getPermissions(role);
  const displayName = currentUser?.nama || role;

  const handleLogout = () => {
    localStorage.removeItem(KEYS.TOKEN);
    localStorage.removeItem(KEYS.CURRENT_USER);
    setShowMobile(false);
    navigate("/login");
  };

  return (
    <div className="paradigma-shell min-vh-100 d-flex">
      <style>{`
        .paradigma-shell {
          background-color: #f6fbfa;
        }
        .paradigma-sidebar-desktop {
          width: 248px;
          min-width: 248px;
          background-color: #E7FAF9;
          border-right: 1px solid rgba(0, 77, 86, 0.12);
          position: sticky;
          top: 0;
          height: 100vh;
        }
        .paradigma-offcanvas.offcanvas {
          background-color: #E7FAF9;
          width: 260px;
        }
        .paradigma-side-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 0.92rem;
          font-weight: 500;
          color: #004D56;
          transition: all 0.15s ease;
        }
        .paradigma-side-link:hover {
          background-color: rgba(0, 77, 86, 0.08);
          color: #004D56;
        }
        .paradigma-side-link.active {
          background-color: #004D56;
          color: #ffffff;
          font-weight: 600;
        }
        .paradigma-logout-btn {
          background-color: transparent;
          color: #004D56;
          font-size: 0.9rem;
        }
        .paradigma-logout-btn:hover {
          background-color: rgba(220, 53, 69, 0.1);
          color: #b02a37;
        }
        .paradigma-topbar {
          background-color: #ffffff;
          border-bottom: 1px solid rgba(0, 77, 86, 0.08);
          position: sticky;
          top: 0;
          z-index: 1020;
        }
        .paradigma-header-profile {
          text-decoration: none;
          color: inherit;
          padding: 4px 8px;
          border-radius: 999px;
          transition: background-color 0.15s ease;
        }
        .paradigma-header-profile:hover {
          background-color: rgba(0, 77, 86, 0.06);
        }
        .paradigma-avatar {
          width: 38px;
          height: 38px;
          border-radius: 999px;
          background-color: #004D56;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
        }
        @media print {
          .paradigma-sidebar-desktop,
          .paradigma-topbar,
          .paradigma-offcanvas {
            display: none !important;
          }
        }
      `}</style>

      {/* Sidebar Desktop */}
      <aside className="paradigma-sidebar-desktop d-none d-lg-block">
        <SidebarContent
          onNavigate={() => {}}
          onLogout={handleLogout}
          perms={perms}
        />
      </aside>

      {/* Sidebar Mobile */}
      <Offcanvas
        show={showMobile}
        onHide={() => setShowMobile(false)}
        className="paradigma-offcanvas d-lg-none"
      >
        <Offcanvas.Body className="p-0">
          <SidebarContent
            onNavigate={() => setShowMobile(false)}
            onLogout={handleLogout}
            perms={perms}
          />
        </Offcanvas.Body>
      </Offcanvas>

      {/* Area Konten Utama */}
      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="paradigma-topbar px-3 px-lg-4 py-2 d-flex align-items-center justify-content-between">
          <Button
            variant="outline-secondary"
            size="sm"
            className="d-lg-none"
            onClick={() => setShowMobile(true)}
          >
            Menu
          </Button>
          <div className="d-none d-lg-block" />

          <Link to="/profil" className="paradigma-header-profile d-flex align-items-center gap-2">
            <div className="text-end lh-sm">
              <div className="small fw-bold" style={{ color: "#004D56" }}>
                {displayName}
              </div>
              <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                {role}
              </div>
            </div>
            <div className="paradigma-avatar">
              {displayName.charAt(0).toUpperCase()}
            </div>
          </Link>
        </header>

        <main className="flex-grow-1 p-3 p-lg-4">{children}</main>
      </div>
    </div>
  );
}

export default AppNavbar;