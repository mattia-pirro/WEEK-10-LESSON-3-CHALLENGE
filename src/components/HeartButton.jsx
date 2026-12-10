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
    const favorites = this.getFavorites();

    for (let i = 0; i < favorites.length; i++) {
      if (favorites[i].imdbID === this.props.movie.imdbID) {
        return true;
      }
    }

    return false;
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
    if (this.props.onFavoriteChange) {
      this.props.onFavoriteChange();
    }
  };
  render() {
    let content;

    if (this.state.favorite) {
      content = <FaHeart className="fs-4" style={{ color: "#d82224" }} />;
    } else {
      content = <FaRegHeart className="fs-4 text-white" />;
    }

    return (
      <button
        type="button"
        className={`btn shadow-none ${this.props.className}`}
        onClick={this.toggleFavorite}
      >
        {content}
      </button>
    );
  }
}

export default MyHeartButton;
