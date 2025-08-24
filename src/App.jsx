import ContactForm from "./components/ContactForm";

export default function App(){
  return (
    <main className="py-5">
      <div className="container">
        <div className="contact-card row g-0 mx-auto" style={{maxWidth: 1000}}>
          <div className="col-12 col-lg-5 position-relative info-side">
            <div className="info-bg"></div>
            <h3 className="fw-bold mb-1">Ponte en contacto con Carlos!</h3>
            <p className="small-muted mb-4">El mejor diseñador de Honduras!</p>

            <ul className="list-unstyled m-0">
              <li className="d-flex align-items-start mb-3">
                <i className="bi bi-telephone me-3 fs-5"></i>
                <div>
                  <div>+504 3393-1328</div>
                  <div>+504 2266-2321</div>
                </div>
              </li>
              <li className="d-flex align-items-start mb-3">
                <i className="bi bi-envelope me-3 fs-5"></i>
                <div>
                  <div>carlos@SuperCarlos.hn</div>
                  <div>Diseñador_Carlos@SuperCarlos.hn</div>
                </div>
              </li>
              <li className="d-flex align-items-start mb-3">
                <i className="bi bi-geo-alt me-3 fs-5"></i>
                <div>
                  <div>Bo Guamilito</div>
                  <div>San Pedro Sula</div>
                </div>
              </li>
            </ul>
          </div>

          <div className="col-12 col-lg-7 form-side">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
