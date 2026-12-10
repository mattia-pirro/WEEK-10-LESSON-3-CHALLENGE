import { Container, Dropdown, Nav } from "react-bootstrap";
import { FaThLarge, FaTh } from "react-icons/fa";
import MyCarouselGallery from "./CarouselGallery";

const MyWelcome = ({ search = "" }) => {
  const searchQuery = search.trim();
  let content = null;

  if (searchQuery === "") {
    content = (
      <>
        <div
          className="d-flex justify-content-between align-items-center mb-3 px-5"
          data-bs-theme="dark"
        >
          <div className="d-flex align-items-center gap-1 gap-sm-3">
            <h4 className="m-0 text-light fs-4 pb-1">Movies</h4>
            <Dropdown>
              <Dropdown.Toggle
                className="btnGenres text-light border-secondary rounded-0"
                size="sm"
                style={{ backgroundColor: "#111111" }}
              >
                Genres
              </Dropdown.Toggle>
              <Dropdown.Menu
                className="rounded-0 py-0"
                style={{ backgroundColor: "#111111" }}
              >
                <Dropdown.Item className="dropdown">Comedy</Dropdown.Item>
                <Dropdown.Item className="dropdown">Drama</Dropdown.Item>
                <Dropdown.Item className="dropdown">Thriller</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
          <Nav className="d-flex align-items-center text-light">
            <Nav.Link
              as="button"
              type="button"
              className="d-flex align-items-center text-white px-1 px-sm-2"
            >
              <FaThLarge />
            </Nav.Link>
            <Nav.Link
              as="button"
              type="button"
              className="d-flex align-items-center text-white px-1 px-sm-2"
            >
              <FaTh />
            </Nav.Link>
          </Nav>
        </div>
        <MyCarouselGallery title="Harry Potter" query="Harry Potter" />
        <MyCarouselGallery title="Transformers" query="Transformers" />
        <MyCarouselGallery title="Star Wars" query="Star Wars" />
      </>
    );
  } else {
    content = (
      <MyCarouselGallery
        key={searchQuery}
        title={`Risultati per "${searchQuery}"`}
        query={searchQuery}
      />
    );
  }

  return (
    <>
      <main>
        <Container fluid className="px-4 mt-4 mb-2">
          {content}
        </Container>
      </main>
    </>
  );
};

export default MyWelcome;
