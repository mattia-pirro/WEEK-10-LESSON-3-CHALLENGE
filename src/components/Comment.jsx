import { ListGroup, Badge, Button } from "react-bootstrap";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { FaStar, FaRegStar } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";

const MyComment = ({ comment, onDelete }) => {
  const handleDelete = () => {
    onDelete?.(comment._id);
  };

  const rating = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= comment.rate) {
      rating.push(<FaStar key={i} className="text-warning fs-5 me-1" />);
    } else {
      rating.push(<FaRegStar key={i} className="text-warning fs-5 me-1" />);
    }
  }

  const autore = comment.author.split("+")[0].split("@")[0];

  return (
    <ListGroup.Item
      className="d-flex justify-content-between align-items-center p-3 mx-2"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      <div className="d-flex flex-column align-items-center w-100 gap-3">
        <div className="w-100">
          <div>
            <p className="m-0 text-white d-flex align-items-center small">
              <FaUserCircle className="fs-1 d-none d-sm-flex me-0 me-sm-2" />
              {autore}
            </p>
          </div>
          <div className="my-3 small d-flex align-items-center">
            {rating} <span className="text-white">({comment.rate})</span>
          </div>
          <div>
            <p className="m-0 mt-3 text-white fw-bold small">Review:</p>
            <p className="m-0 mt-2 text-white small">{comment.comment}</p>
          </div>
        </div>
        <div className="w-100">
          <Button
            className="btn-danger btn-sm rounded-0 border-0 p-2 d-flex align-content-center justify-content-center w-100"
            type="button"
            onClick={handleDelete}
          >
            <span className="text-white me-1 fw-bold">Elimina</span>
            <RiDeleteBin5Fill style={{ width: "20px", height: "20px" }} />
          </Button>
        </div>
      </div>
    </ListGroup.Item>
  );
};

export default MyComment;
