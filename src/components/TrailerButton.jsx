import { Button } from "react-bootstrap";
import { IoIosPlay } from "react-icons/io";

const MyTrailerButton = ({ movieTitle }) => {
  const handleTrailer = (e) => {
    e.stopPropagation();
    const query = encodeURIComponent(`${movieTitle} trailer`);
    const youtubeUrl = `https://www.youtube.com/results?search_query=${query}`;
    window.open(youtubeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-100">
      <Button
        className="btn-danger btn-sm fs-6 text-white border-0 rounded-0 p-2 w-100 d-flex align-items-center justify-content-center ps-0"
        onClick={handleTrailer}
      >
        <IoIosPlay style={{ width: "22px", height: "22px" }} className="m-0" />
        Trailer
      </Button>
    </div>
  );
};

export default MyTrailerButton;
