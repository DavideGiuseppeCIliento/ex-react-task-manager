import img5 from "../assets/image/S.jpg";

export default function HomePage() {
  return (
    <>
      {/* // HERO SECTION */}
      <div className="container-fluid py-5 bg-primary text-white">
        <div className="row">
          <div className="col text-center">
            <h1>Siamo il tuo gestore di TASK!</h1>
          </div>
        </div>
      </div>
      {/* Altra sezione */}
      <div className="container-fluid py-5 ">
        <div className="row">
          <div className="col text-center">
            <p>Cuccuruccucù paloma, hay hay hay hay hay cantava!</p>
            <img src={img5} alt="Immagine" />
          </div>
        </div>
      </div>
    </>
  );
}
