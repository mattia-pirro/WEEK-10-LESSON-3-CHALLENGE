import { Component } from "react";
import MyNavbar from "./components/Navbar";
import MyWelcome from "./components/Welcome";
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
      <>
        <MyNavbar
          text={this.state.text}
          onTextChange={this.textChange}
          onSearchSubmit={this.searchSubmit}
        />
        <MyWelcome search={this.state.search} />
        <MyFooter />
      </>
    );
  }
}

export default App;
