import { Component } from "react";
import { Container, Row } from "react-bootstrap";
import MyCard from "./Card";

class MyList extends Component {
  state = {
    favorites: JSON.parse(localStorage.getItem("favorites")) || [],
  };

  reloadFavorites = () => {
    this.setState({
      favorites: JSON.parse(localStorage.getItem("favorites")) || [],
    });
  };

  render() {
    const { favorites } = this.state;

    let content;

    if (favorites.length === 0) {
      content = (
        <p className="fst-italic text-secondary px-5 py-2">
          Nessun film nei preferiti
        </p>
      );
    } else {
      content = (
        <Row className="py-3 px-5">
          {favorites.map((movie) => (
            <MyCard
              key={movie.imdbID}
              movie={movie}
              onFavoriteChange={this.reloadFavorites}
            />
          ))}
        </Row>
      );
    }

    return (
      <main style={{ minHeight: "100vh" }}>
        <Container fluid className="px-4 mt-4">
          <h5 className="text-light px-5 fs-4">My List</h5>
          {content}
        </Container>
      </main>
    );
  }
}

export default MyList;
