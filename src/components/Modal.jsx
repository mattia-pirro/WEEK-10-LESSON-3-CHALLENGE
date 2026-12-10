import { Component } from "react";
import { Modal } from "react-bootstrap";
import MyAddForm from "./AddForm";
import MyCommentsList from "./CommentsList";

class MyModal extends Component {
  state = {
    reloadKey: 0,
  };

  reloadComments = () => {
    this.setState({ reloadKey: this.state.reloadKey + 1 });
  };

  render() {
    const { show, onHide, movie } = this.props;

    return (
      <>
        <Modal show={show} onHide={onHide} centered data-bs-theme="light">
          <Modal.Header
            className="rounded-0 border-0 px-4"
            style={{ backgroundColor: "#1A1A1A" }}
            closeButton
          >
            <Modal.Title className="fs-3 title pe-3">{movie.Title}</Modal.Title>
          </Modal.Header>
          <Modal.Body
            className="rounded-0 border-0 pt-0"
            style={{ backgroundColor: "#1A1A1A" }}
          >
            <MyAddForm
              imdbID={movie.imdbID}
              onCommentAdded={this.reloadComments}
            />
          </Modal.Body>
          <Modal.Footer
            className="d-flex flex-column align-items-start rounded-0 border-0 pt-0"
            style={{ backgroundColor: "#1A1A1A" }}
          >
            <p className="m-0 mb-2 mx-2 fw-bold text-white">Recensioni</p>
            <MyCommentsList key={this.state.reloadKey} imdbID={movie.imdbID} />
          </Modal.Footer>
        </Modal>
      </>
    );
  }
}

export default MyModal;
