export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 ps-3 pe-3">
      <div className="container">
        <div className="row">
          {/* About */}
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase fw-bold border-bottom pb-2">
              Chi Siamo
            </h6>
            <p>Dal 1994 vendiamo libri in tutta Italia. Che aspetti?</p>
            <p>
              <i className="bi bi-geo-alt-fill me-2"></i> Via ciccipanza 45,
              Trani
            </p>
            <p>
              <i className="bi bi-telephone-fill me-2"></i> (+800) 123 4567 890
            </p>
            <p>
              <i className="bi bi-envelope-fill me-2"></i> info@bookstore.com
            </p>
          </div>

          {/* Tweets */}
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase fw-bold border-bottom pb-2">
              Ultimi Post X
            </h6>
            <p>
              <i className="bi bi-twitter me-2"></i> Amazing post on @tutsplus{" "}
              <br />
              <a href="http://t.co/duajgajahuz" className="text-info">
                http://t.co/duajgajahuz
              </a>
            </p>
            <p>
              <i className="bi bi-twitter me-2"></i> Another great challenge
              update <br />
              <a href="http://t.co/duajgajahuz" className="text-info">
                http://t.co/duajgajahuz
              </a>
            </p>
          </div>

          {/* Info */}
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase fw-bold border-bottom pb-2">
              Informazioni
            </h6>
            <ul className="list-unstyled">
              <li>
                <a
                  href="#"
                  className="text-white text-decoration-none d-block py-1"
                >
                  Chi Siamo
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-decoration-none d-block py-1"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-decoration-none d-block py-1"
                >
                  Best Sellers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-decoration-none d-block py-1"
                >
                  Contattaci{" "}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-decoration-none d-block py-1"
                >
                  Termini d'Uso{" "}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white text-decoration-none d-block py-1"
                >
                  Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-3 mb-4">
            <h6 className="text-uppercase fw-bold border-bottom pb-2">
              Newsletter
            </h6>
            <p>Iscriviti per ricevere novità e promozioni.</p>
            <div className="input-group">
              <input
                type="email"
                className="form-control bg-dark text-white border-white"
                placeholder="E-mail ID"
              />
              <button className="btn btn-info text-white">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Footer base */}
        <div className="text-center pt-4 border-top border-secondary mt-4">
          <small className="text-secondary">
            © 2025 BooksGuide. Tutti i diritti riservati.
          </small>
        </div>
      </div>
    </footer>
  );
}
