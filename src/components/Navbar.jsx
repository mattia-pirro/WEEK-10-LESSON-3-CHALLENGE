import { Container, Nav, Navbar, Form } from "react-bootstrap";
import { Link, useLocation } from "react-router";
import { FaBell, FaUser } from "react-icons/fa";
import netflix from "../assets/img/netflix.png";

const MyNavbar = ({ text, onTextChange, onSearchSubmit }) => {
  const location = useLocation();
  const isMovies = location.pathname === "/movies";

  return (
    <>
      <header className="sticky-top">
        <Navbar
          expand="lg"
          style={{ backgroundColor: "#1A1A1A" }}
          data-bs-theme="dark"
          className="px-5"
        >
          <Container fluid className="px-4 py-2">
            <Link
              to="/"
              className="navbar-brand d-flex align-items-center me-4"
            >
              <img src={netflix} alt="Netflix" style={{ height: "22px" }} />
            </Link>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Link to="/" className="nav-link fw-bold">
                  Home
                </Link>
                <Link to="/tv-shows" className="nav-link fw-bold">
                  TV Shows
                </Link>
                <Link to="/movies" className="nav-link fw-bold">
                  Movies
                </Link>
                <Link to="/my-list" className="nav-link fw-bold">
                  My List
                </Link>
              </Nav>
              <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-2 mt-2 mt-lg-0">
                {isMovies && (
                  <Form onSubmit={onSearchSubmit}>
                    <Form.Control
                      type="text"
                      size="sm"
                      placeholder="Cerca e premi Invio"
                      value={text}
                      onChange={onTextChange}
                      className="search-bar border-secondary shadow-none rounded-0"
                      style={{ width: "200px" }}
                    />
                  </Form>
                )}
                <div>
                  <Nav className="me-auto d-flex flex-row align-items-center gap-3 gap-lg-0">
                    <Nav.Link className="d-flex align-items-center text-white">
                      KIDS
                    </Nav.Link>
                    <Nav.Link className="d-flex align-items-center text-white">
                      <FaBell />
                    </Nav.Link>
                    <Nav.Link className="d-flex align-items-center text-white">
                      <FaUser />
                    </Nav.Link>
                  </Nav>
                </div>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>
    </>
  );
};

export default MyNavbar;
