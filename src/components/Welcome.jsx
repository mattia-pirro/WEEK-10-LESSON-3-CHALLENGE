import home from "../assets/img/home.jpeg";

const MyWelcome = () => {
  return (
    <main
      className="d-flex flex-column justify-content-center align-items-center text-center px-3"
      style={{
        height: "100vh",
        backgroundImage: `url(${home})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="title fw-bold fs-1 mb-3">Benvenuti in Netflix</h1>
      <p className="text-white fs-5">
        Scopri tutte le nuove uscite, i nuovi Film, le nuove serie TV e tanto
        altro, senza limiti.
      </p>
    </main>
  );
};

export default MyWelcome;
