import { Component } from "react";
import { Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router";
import MyHeartButton from "./HeartButton";
import MyTrailerButton from "./TrailerButton";
import MyInfoButton from "./InfoButton";

class MyCard extends Component {
  openDetails = () => {
    this.props.navigate(`/movie/${this.props.movie.imdbID}`);
  };

  render() {
    const { movie, onFavoriteChange } = this.props;

    return (
      <>
        <Col xs={12} sm={6} md={4} lg={3} xl={2} className="mb-3">
          <Card
            className="movie-card h-100 bg-dark border-0 rounded-0"
            onClick={this.openDetails}
            style={{ cursor: "pointer" }}
          >
            <Card.Img
              variant="top"
              src={movie.Poster}
              alt={movie.Title}
              style={{ height: "300px", objectFit: "cover" }}
              className="rounded-0"
            />
            <div className="movie-overlay position-absolute bottom-0 rounded-0 start-0 w-100 h-100 p-3 pt-5 text-white">
              <MyHeartButton
                movie={movie}
                onFavoriteChange={onFavoriteChange}
                className="p-0 border-0 position-absolute top-0 end-0 m-2"
              />
              <div className="d-flex flex-column mt-auto gap-2 justify-content-center align-items-center">
                <MyTrailerButton movieTitle={movie.Title} />
                <MyInfoButton movieTitle={movie.Title} />
              </div>
              <div className="d-flex flex-column mt-auto">
                <p className="m-0 fw-bold">{movie.Title}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <p className="m-0 small">{movie.Year}</p>
                  <p className="m-0 small">
                    {((Math.floor(Math.random() * 21) + 30) / 10).toFixed(1)}
                    <span className="text-warning ms-1">★</span>
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </Col>
      </>
    );
  }
}

const MyCardRouter = ({ movie, onFavoriteChange }) => {
  const navigate = useNavigate();

  return (
    <MyCard
      movie={movie}
      onFavoriteChange={onFavoriteChange}
      navigate={navigate}
    />
  );
};

export default MyCardRouter;