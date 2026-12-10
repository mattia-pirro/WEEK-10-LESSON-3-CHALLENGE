import { Component } from "react";
import { Row, Form, Button, Alert } from "react-bootstrap";
import { COMMENTS_URL, authHeaders } from "../config";
import { IoMdSend } from "react-icons/io";

class MyAddForm extends Component {
  state = {
    comment: "",
    rate: "1",
    esito: null,
    isSending: false,
  };

  commentChange = (e) => {
    this.setState({ comment: e.target.value });
  };

  rateChange = (e) => {
    this.setState({ rate: e.target.value });
  };

  componentWillUnmount() {
    clearTimeout(this.timer);
  }

  sendComment = async (e) => {
    e.preventDefault();
    clearTimeout(this.timer);
    this.setState({ isSending: true, esito: null });
    try {
      const response = await fetch(COMMENTS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          comment: this.state.comment.trim(),
          rate: Number(this.state.rate),
          elementId: this.props.imdbID,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      this.setState({ comment: "", rate: "1", esito: "ok" });
      this.timer = setTimeout(() => {
        this.setState({ esito: null });
      }, 2000);
      this.props.onCommentAdded();
    } catch (err) {
      this.setState({ esito: `Invio non riuscito (${err.message})` });
    } finally {
      this.setState({ isSending: false });
    }
  };

  render() {
    const { comment, rate, esito, isSending } = this.state;

    let alertEsito = null;
    if (esito === "ok") {
      alertEsito = (
        <Alert variant="success" className="mt-3 mb-0">
          Recensione inviata!
        </Alert>
      );
    } else if (esito !== null && esito !== "ok") {
      alertEsito = (
        <Alert variant="danger" className="mt-3 mb-0">
          Errore: {esito}
        </Alert>
      );
    }

    return (
      <>
        <Form onSubmit={this.sendComment} className="mx-1">
          <Row className="mb-2">
            <Form.Group controlId={`comment-${this.props.imdbID}`}>
              <Form.Label className="text-white fs-5">Recensione</Form.Label>
              <Form.Control
                type="text"
                placeholder="Scrivi la tua recensione..."
                value={comment}
                onChange={this.commentChange}
                className="form-input shadow-none rounded-0 mb-2"
                required
              />
            </Form.Group>
          </Row>

          <Row className="mb-3">
            <Form.Group controlId={`rating-${this.props.imdbID}`}>
              <Form.Label className="text-white fs-5">Valutazione</Form.Label>
              <Form.Select
                className="form-input shadow-none rounded-0"
                value={rate}
                onChange={this.rateChange}
                required
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </Form.Select>
            </Form.Group>
          </Row>
          <Row>
            <div className="d-flex flex-column align-content-center justify-content-center w-100">
              <Button
                className="btn-danger rounded-0 p-2 border-0 d-flex align-content-center justify-content-center w-100 mt-2"
                type="submit"
                disabled={isSending}
              >
                <span className="text-white fw-bold me-1 small">Invia</span>
                <IoMdSend style={{ width: "22px", height: "22px" }} />
              </Button>
              <div>{alertEsito}</div>
            </div>
          </Row>
        </Form>
      </>
    );
  }
}

export default MyAddForm;
