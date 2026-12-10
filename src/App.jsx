import { Component } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import MyNavbar from "./components/Navbar";
import MyWelcome from "./components/Welcome";
import MyMovies from "./components/Movies";
import MyNotFound from "./components/NotFound";
import MyList from "./components/List";
import MyMovieDetails from "./components/MovieDetails";
import MyFooter from "./components/Footer";

class App extends Component {
  state = {
    text: "",
    search: "",
  };

  textChange = (e) => {
    const value = e.target.value;

    if (value.trim() === "") {
      this.setState({ text: value, search: "" });
      return;
    }

    this.setState({ text: value });
  };

  searchSubmit = (e) => {
    e.preventDefault();
    const query = this.state.text.trim();

    if (query === "") {
      this.setState({ search: "" });
      return;
    }

    if (query.length < 3) {
      return;
    }

    this.setState({ search: query });
  };

  render() {
    return (
      <BrowserRouter>
        <MyNavbar
          text={this.state.text}
          onTextChange={this.textChange}
          onSearchSubmit={this.searchSubmit}
        />
        <Routes>
          <Route path="/" element={<MyWelcome />} />
          <Route
            path="/movies"
            element={<MyMovies search={this.state.search} />}
          />
          <Route path="/tv-shows" element={<MyNotFound />} />
          <Route path="/my-list" element={<MyList />} />
          <Route path="/movie/:movieId" element={<MyMovieDetails />} />
        </Routes>
        <MyFooter />
      </BrowserRouter>
    );
  }
}

export default App;