import { Button } from "react-bootstrap";
import { IoIosBook } from "react-icons/io";

const MyInfoButton = ({ movieTitle }) => {
  const handleInfo = (e) => {
    e.stopPropagation();
    const query = encodeURIComponent(movieTitle);
    const wikipediaUrl = `https://it.wikipedia.org/wiki/Special:Search?search=${query}`;
    window.open(wikipediaUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-100">
      <Button
        className="btn-danger btn-sm fs-6 text-white border-0 rounded-0 p-2 w-100 d-flex align-items-center justify-content-center ps-0"
        onClick={handleInfo}
      >
        <IoIosBook
          style={{ width: "22px", height: "22px" }}
          className="m-0 me-1"
        />
        Curiosità
      </Button>
    </div>
  );
};

export default MyInfoButton;
