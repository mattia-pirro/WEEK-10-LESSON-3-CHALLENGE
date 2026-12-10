import { Component } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router";
import { omdbUrl, checkOmdb } from "../config";
import MyAddForm from "./AddForm";
import MyCommentsList from "./CommentsList";
import MyHeartButton from "./HeartButton";
import MyTrailerButton from "./TrailerButton";
import MyInfoButton from "./InfoButton";
import MySpinner from "./Spinner";
import ErrorAlert from "./Alert";

class MyMovieDetails extends Component {
  state = {
    movie: null,
    loading: false,
    error: null,
    reloadKey: 0,
  };

  componentDidMount() {
    this.fetchMovie();
  }

  fetchMovie = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch(omdbUrl({ i: this.props.imdbID }));
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      checkOmdb(data);
      this.setState({ movie: data });
    } catch (err) {
      this.setState({ error: err.message });
    } finally {
      this.setState({ loading: false });
    }
  };

  reloadComments = () => {
    this.setState({ reloadKey: this.state.reloadKey + 1 });
  };

  goBack = () => {
    this.props.navigate(-1);
  };

  render() {
    const { movie, loading, error, reloadKey } = this.state;

    if (loading) {
      return (
        <div className="px-5 mt-4">
          <MySpinner />
        </div>
      );
    }

    if (error) {
      return (
        <div className="px-5 mt-4">
          <ErrorAlert message={error} />
        </div>
      );
    }

    if (!movie) {
      return null;
    }

    return (
      <main className="mb-4" style={{ minHeight: "60vh" }}>
        <Container fluid className="px-5 mt-4">
          <Row className="mb-3">
            <Col>
              <Button
                variant="outline-light"
                className="rounded-0 d-flex align-items-center justify-content-center p-0"
                style={{ width: "40px", height: "40px" }}
                onClick={this.goBack}
              >
                ❮
              </Button>
            </Col>
          </Row>
          <Row>
            <Col xs={12} lg={7} className="mb-4">
              <Row>
                <Col xs={12} md={5} className="mb-3">
                  <img src={movie.Poster} alt={movie.Title} className="w-100" />
                </Col>
                <Col xs={12} md={7}>
                  <h1 className="title fw-bold">{movie.Title}</h1>
                  <div className="d-flex gap-4 text-white mb-3">
                    <p className="m-0 fs-5">{movie.Year}</p>
                    <p className="m-0 fs-5">-</p>
                    <p className="m-0 fs-5">
                      {movie.imdbRating}
                      <span className="text-warning ms-1">★</span>
                    </p>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <MyHeartButton
                      movie={movie}
                      className="p-2 rounded-0 border-0 border-secondary"
                    />
                    <MyTrailerButton movieTitle={movie.Title} />
                    <MyInfoButton movieTitle={movie.Title} />
                  </div>
                </Col>
              </Row>
            </Col>
            <Col xs={12} lg={5}>
              <div className="p-4" style={{ backgroundColor: "#1A1A1A" }}>
                <MyAddForm
                  imdbID={movie.imdbID}
                  onCommentAdded={this.reloadComments}
                />
                <p className="mt-4 mb-2 mx-2 fw-bold text-white fs-5">
                  Recensioni
                </p>
                <MyCommentsList key={reloadKey} imdbID={movie.imdbID} />
              </div>
            </Col>
          </Row>
        </Container>
      </main>
    );
  }
}

const MyMovieDetailsRouter = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();

  return <MyMovieDetails imdbID={movieId} navigate={navigate} />;
};

export default MyMovieDetailsRouter;
