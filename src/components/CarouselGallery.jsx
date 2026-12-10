import { Component } from "react";
import { Carousel, Row } from "react-bootstrap";
import { omdbUrl, checkOmdb } from "../config";
import MyCard from "./Card";
import MySpinner from "./Spinner";
import ErrorAlert from "./Alert";

class MyCarouselGallery extends Component {
  state = {
    movies: [],
    loading: false,
    error: null,
    cardsPerSlide: this.getCardsPerSlide(),
    activeIndex: 0,
  };

  getCardsPerSlide() {
    if (window.innerWidth < 576) {
      return 1;
    }
    if (window.innerWidth < 768) {
      return 2;
    }
    if (window.innerWidth < 992) {
      return 3;
    }
    if (window.innerWidth < 1200) {
      return 4;
    }
    return 6;
  }

  handleResize = () => {
    const nextCount = this.getCardsPerSlide();
    if (nextCount !== this.state.cardsPerSlide) {
      this.setState({ cardsPerSlide: nextCount, activeIndex: 0 });
    }
  };

  handleSelect = (selectedIndex) => {
    this.setState({ activeIndex: selectedIndex });
  };

  componentDidMount() {
    this.fetchMovies();
    window.addEventListener("resize", this.handleResize);
  }

  componentDidUpdate(propsPrecedente) {
    if (propsPrecedente.query !== this.props.query) {
      this.fetchMovies();
    }
  }

  componentWillUnmount() {
    window.removeEventListener("resize", this.handleResize);
  }

  fetchMovies = async () => {
    this.setState({ loading: true, error: null, activeIndex: 0 });
    try {
      const response = await fetch(omdbUrl({ s: this.props.query }));
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      checkOmdb(data);
      this.setState({ movies: data.Search || [] });
    } catch (err) {
      this.setState({ error: err.message });
    } finally {
      this.setState({ loading: false });
    }
  };

  render() {
    const { movies, loading, error, cardsPerSlide, activeIndex } = this.state;

    const slides = [];
    for (let i = 0; i < movies.length; i += cardsPerSlide) {
      slides.push(movies.slice(i, i + cardsPerSlide));
    }

    let content = null;
    if (loading) {
      content = (
        <div className="px-5">
          <MySpinner />
        </div>
      );
    } else if (error) {
      content = (
        <div className="px-5">
          <ErrorAlert message={error} />
        </div>
      );
    } else {
      content = (
        <Carousel
          interval={null}
          indicators={false}
          wrap={false}
          activeIndex={activeIndex}
          onSelect={this.handleSelect}
        >
          {slides.map((slide, index) => (
            <Carousel.Item key={`${cardsPerSlide}-${index}`}>
              <Row className="py-3 px-5">
                {slide.map((movie) => (
                  <MyCard key={movie.imdbID} movie={movie} />
                ))}
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      );
    }

    return (
      <section>
        <h5 className="text-light px-5">{this.props.title}</h5>
        {content}
      </section>
    );
  }
}

export default MyCarouselGallery;
