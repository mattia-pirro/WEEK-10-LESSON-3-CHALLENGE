import { Container, Row, Col, Nav, Button } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const MyFooter = () => {
  return (
    <>
      <footer
        className="navbar py-0 px-5 mt-2"
        style={{ backgroundColor: "#1A1A1A" }}
        data-bs-theme="dark"
      >
        <Container
          style={{ maxWidth: "1000px" }}
          className="py-4 d-flex flex-column align-items-start"
        >
          <Nav className="navbar-nav d-flex flex-row align-items-center gap-3 mb-3">
            <Nav.Link className="p-0 fs-5">
              <FaFacebook />
            </Nav.Link>
            <Nav.Link className="p-0 fs-5">
              <FaInstagram />
            </Nav.Link>
            <Nav.Link className="p-0 fs-5">
              <FaTwitter />
            </Nav.Link>
            <Nav.Link className="p-0 fs-5">
              <FaYoutube />
            </Nav.Link>
          </Nav>
          <Row className="w-100 d-flex flex-row justify-content-between">
            <Col xs={6} md={3}>
              <Nav className="navbar-nav flex-column">
                <Nav.Link className="ps-0 small">Audio and Subtitles</Nav.Link>
                <Nav.Link className="ps-0 small">Media Center</Nav.Link>
                <Nav.Link className="ps-0 small">Privacy</Nav.Link>
                <Nav.Link className="ps-0 small">Contact us</Nav.Link>
              </Nav>
            </Col>
            <Col xs={6} md={3}>
              <Nav className="navbar-nav flex-column">
                <Nav.Link className="ps-0 small">Audio Description</Nav.Link>
                <Nav.Link className="ps-0 small">Investor Relations</Nav.Link>
                <Nav.Link className="ps-0 small">Legal Notices</Nav.Link>
              </Nav>
            </Col>
            <Col xs={6} md={3}>
              <Nav className="navbar-nav flex-column">
                <Nav.Link className="ps-0 small">Help Center</Nav.Link>
                <Nav.Link className="ps-0 small">Jobs</Nav.Link>
                <Nav.Link className="ps-0 small">Cookie Preferences</Nav.Link>
              </Nav>
            </Col>
            <Col xs={6} md={3}>
              <Nav className="navbar-nav flex-column">
                <Nav.Link className="ps-0 small">Gift Cards</Nav.Link>
                <Nav.Link className="ps-0 small">Terms of Use</Nav.Link>
                <Nav.Link className="ps-0 small">Corporate Info</Nav.Link>
              </Nav>
            </Col>
          </Row>

          <Button
            variant="outline-secondary"
            size="sm"
            className="mt-3 rounded-0"
          >
            Service Code
          </Button>
          <p className="small text-muted mt-4 mb-1">
            © 1997-2026 Netflix, Inc.
          </p>
        </Container>
      </footer>
    </>
  );
};

export default MyFooter;
