import { Component } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";

class MyHeartButton extends Component {
  state = {
    favorite: this.isFavorite(),
  };

  getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  }

  isFavorite() {
    return this.getFavorites().some(
      (film) => film.imdbID === this.props.movie.imdbID,
    );
  }

  toggleFavorite = (e) => {
    e.stopPropagation();
    let favorites = this.getFavorites();

    if (this.state.favorite) {
      favorites = favorites.filter(
        (film) => film.imdbID !== this.props.movie.imdbID,
      );
    } else {
      favorites.push(this.props.movie);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    this.setState({ favorite: !this.state.favorite });
    this.props.onFavoriteChange?.();
  };

  render() {
    return (
      <button
        type="button"
        className={`btn shadow-none ${this.props.className}`}
        onClick={this.toggleFavorite}
      >
        {this.state.favorite ? (
          <FaHeart className="fs-4" style={{ color: "#d82224" }} />
        ) : (
          <FaRegHeart className="fs-4 text-white" />
        )}
      </button>
    );
  }
}

export default MyHeartButton;
