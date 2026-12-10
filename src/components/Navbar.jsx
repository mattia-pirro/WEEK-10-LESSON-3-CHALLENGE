import { Container, Nav, Navbar, Form } from "react-bootstrap";
import { FaBell, FaUser } from "react-icons/fa";
import netflix from "../assets/img/netflix.png";

const MyNavbar = ({ text, onTextChange, onSearchSubmit }) => {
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
            <Navbar.Brand
              href="index.html"
              className="d-flex align-items-center me-4"
            >
              <img src={netflix} alt="Netflix" style={{ height: "22px" }} />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link className="fw-bold">Home</Nav.Link>
                <Nav.Link className="text-white fw-bold">TV Shows</Nav.Link>
                <Nav.Link className="fw-bold">Movies</Nav.Link>
                <Nav.Link className="fw-bold">Recently Added</Nav.Link>
                <Nav.Link className="fw-bold">My List</Nav.Link>
              </Nav>
              <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-2 mt-2 mt-lg-0">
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
