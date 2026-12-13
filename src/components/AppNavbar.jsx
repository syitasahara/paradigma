import React from "react";
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { KEYS, ROLES, getPermissions } from "../utils/paradigmaStore";

function AppNavbar() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || "null");
  const role = currentUser?.role || ROLES.KADER;
  const perms = getPermissions(role);

  const handleLogout = () => {
    localStorage.removeItem(KEYS.TOKEN);
    localStorage.removeItem(KEYS.CURRENT_USER);
    navigate("/login");
  };

  return (
    <Navbar bg="white" expand="lg" className="border-bottom shadow-sm sticky-top">
      <Container>
        <Navbar.Brand as={NavLink} to="/dashboard" className="fw-bold d-flex align-items-center gap-2">
          <span>PARADIGMA</span>
          <Badge bg="success" className="fw-normal">
            Posyandu
          </Badge>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="paradigma-nav" />

        <Navbar.Collapse id="paradigma-nav">
          <Nav className="me-auto gap-1 my-2 my-lg-0">
            <Nav.Link as={NavLink} to="/dashboard">
              Dashboard
            </Nav.Link>

            {perms.canInputPeserta && (
              <Nav.Link as={NavLink} to="/peserta">
                Peserta
              </Nav.Link>
            )}

            {perms.canInputSkrining && (
              <Nav.Link as={NavLink} to="/skrining">
                Skrining
              </Nav.Link>
            )}

            {perms.canInputSkrining && (
              <Nav.Link as={NavLink} to="/riwayat">
                Riwayat Kunjungan
              </Nav.Link>
            )}

            {perms.canViewRekapExport && (
              <Nav.Link as={NavLink} to="/rekap">
                Rekap & Ekspor
              </Nav.Link>
            )}

            <Nav.Link as={NavLink} to="/profil">
              Profil {perms.canApproveUsers ? "(ACC)" : ""}
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
            <div className="text-lg-end lh-sm">
              <div className="small fw-semibold">{currentUser?.nama || role}</div>
              <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                {role}
              </div>
            </div>
            <Button variant="outline-danger" size="sm" onClick={handleLogout}>
              Keluar
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;