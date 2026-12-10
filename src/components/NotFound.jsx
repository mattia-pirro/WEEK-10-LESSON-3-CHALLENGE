import notFound from "../assets/img/netflix-404.png";

const MyNotFound = () => {
  return (
    <main
      className="d-flex flex-column justify-content-center align-items-center text-center px-3 py-5"
      style={{ minHeight: "100vh" }}
    >
      <h1 className="title fw-bold fs-1">ERROR 404 Page Not Found</h1>
      <img
        src={notFound}
        alt="Logo Netflix Not Found"
        style={{ height: "300px" }}
        className="my-5"
      />
      <p className="text-white fs-4">
        The resource requested could not be found on this server!
      </p>
    </main>
  );
};

export default MyNotFound;
