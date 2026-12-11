import React from "react";
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";

function AppNavbar() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem("paradigma_user_role") || "Kader Posyandu";
  const userEmail = localStorage.getItem("paradigma_user_email") || "";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("paradigma_user_role");
    localStorage.removeItem("paradigma_user_email");
    navigate("/login");
  };

  return (
    <Navbar bg="white" expand="lg" className="border-bottom shadow-sm sticky-top">
      <Container>
        <Navbar.Brand as={NavLink} to="/dashboard" className="fw-bold d-flex align-items-center gap-2">
          <span>PARADIGMA</span>
          <Badge bg="info" text="dark" className="fw-normal">
            Posyandu
          </Badge>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="paradigma-navbar" />

        <Navbar.Collapse id="paradigma-navbar">
          <Nav className="me-auto gap-1 my-2 my-lg-0">
            <Nav.Link as={NavLink} to="/dashboard">
              Dashboard
            </Nav.Link>
            <Nav.Link as={NavLink} to="/peserta">
              Peserta
            </Nav.Link>
            <Nav.Link as={NavLink} to="/skrining">
              Skrining
            </Nav.Link>
            <Nav.Link as={NavLink} to="/rekap">
              Rekap & Ekspor
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-3 mt-2 mt-lg-0">
            <div className="text-lg-end lh-sm">
              <div className="small fw-semibold">{userRole}</div>
              {userEmail && <div className="text-muted" style={{ fontSize: "0.78rem" }}>{userEmail}</div>}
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