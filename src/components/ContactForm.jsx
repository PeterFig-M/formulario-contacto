import { useState } from "react";


export default function ContactForm(){
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");




/* validaciones */
  const validate = () => {
    const e = {};
    if(!form.name.trim()) e.name = "El nombre es obligatorio.";
    if(!form.email.trim()) e.email = "El correo es obligatorio.";
    else if(!/\S+@\S+\.\S+/.test(form.email)) e.email = "Ingrese un correo válido.";
    if(!form.message.trim()) e.message = "El mensaje es obligatorio.";
    return e;
  };

  const handleChange = (ev) => setForm({ ...form, [ev.target.name]: ev.target.value });

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if(Object.keys(e).length){ setErrors(e); setSuccess(""); return; }
    setErrors({});
    setSuccess("Gracias por tu mensaje");
    setForm({ name:"", email:"", message:"" });
  };



  const handleReset = () => { setForm({ name:"", email:"", message:"" }); setErrors({}); setSuccess(""); };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label text-white-50">Nombre completo</label>
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-person"></i></span>


            <input
              type="text"
              name="name"
              placeholder="Pedro Figueroa"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={form.name}
              onChange={handleChange}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
        </div>


        <div className="mb-3">
          <label className="form-label text-white-50">Correo electrónico</label>
          <div className="input-group">
            <span className="input-group-text"><i className="bi bi-envelope"></i></span>
            <input
              type="email"
              name="email"
              placeholder="Pedro@gmail.com"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
        </div>


        <div className="mb-4">
          <label className="form-label text-white-50">Mensaje</label>
          <textarea
            name="message"
            rows="5"
            placeholder="Hola Carlos, tengo un trabajo.."
            className={`form-control ${errors.message ? "is-invalid" : ""}`}
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && <div className="invalid-feedback">{errors.message}</div>}
        </div>





        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-send">
            ENVIAR MENSAJE <i className="bi bi-arrow-right-short ms-1"></i>
          </button>
          <button type="button" className="btn btn-light" onClick={handleReset}>
            Limpiar
          </button>
        </div>
      </form>

      {success && <div className="alert alert-success mt-3">{success}</div>}
    </>
  );
}
