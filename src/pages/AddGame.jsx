
import { useState, useEffect } from "react";
import {
  FaSave,
  FaArrowLeft,
  FaGamepad,
  FaImage,
  FaYoutube,
} from "react-icons/fa";

function AddGame({ onAgregar, onCancelar, juegoEditar }) {
  const [formulario, setFormulario] = useState({
    title: "",
    developer: "",
    platform: "",
    category: "",
    year: "",
    description: "",
    image: "",
    video: "",
  });

  useEffect(() => {
    setFormulario({
      title: juegoEditar?.title || "",
      developer: juegoEditar?.developer || "",
      platform: juegoEditar?.platform || "",
      category: juegoEditar?.category || "",
      year: juegoEditar?.year || "",
      description: juegoEditar?.description || "",
      image: juegoEditar?.image || "",
      video: juegoEditar?.video || "",
    });
  }, [juegoEditar]);

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    onAgregar({
      ...formulario,
      id: juegoEditar?.id || Date.now().toString(),
      year: Number(formulario.year),
    });
  };

  return (
    <div className="panel-juego">

      <button
        type="button"
        className="volver-juego"
        onClick={onCancelar}
      >
        <FaArrowLeft /> Volver al catálogo
      </button>

      <div className="encabezado-formulario">
        <div className="icono-formulario">
          <FaGamepad />
        </div>

        <div>
          <h2>{juegoEditar ? "Editar videojuego" : "Nuevo videojuego"}</h2>

          <p>
            {juegoEditar
              ? "Actualiza la información de tu videojuego."
              : "Registra un nuevo videojuego en GAMEWORLD."}
          </p>
        </div>
      </div>

      <form onSubmit={manejarEnvio} className="form-juego">

        <div className="seccion-formulario">
          <h3>Información general</h3>

          <div className="grid-formulario">

            <div className="campo-juego">
              <label>Nombre del juego</label>
              <input
                name="title"
                value={formulario.title}
                onChange={manejarCambio}
                placeholder="Ej. Minecraft"
                required
              />
            </div>

            <div className="campo-juego">
              <label>Desarrollador</label>
              <input
                name="developer"
                value={formulario.developer}
                onChange={manejarCambio}
                placeholder="Ej. Mojang Studios"
                required
              />
            </div>

            <div className="campo-juego">
              <label>Plataforma</label>
              <input
                name="platform"
                value={formulario.platform}
                onChange={manejarCambio}
                placeholder="Ej. PC, PlayStation"
                required
              />
            </div>

            <div className="campo-juego">
              <label>Categoría</label>
              <input
                name="category"
                value={formulario.category}
                onChange={manejarCambio}
                placeholder="Ej. Aventura"
                required
              />
            </div>

            <div className="campo-juego">
              <label>Año de lanzamiento</label>
              <input
                name="year"
                type="number"
                value={formulario.year}
                onChange={manejarCambio}
                min="1970"
                max="2100"
                placeholder="Ej. 2025"
                required
              />
            </div>

          </div>
        </div>

        <div className="seccion-formulario">
          <h3>Descripción</h3>

          <div className="campo-juego">
            <label>Descripción del videojuego</label>

            <textarea
              name="description"
              value={formulario.description}
              onChange={manejarCambio}
              placeholder="Escribe una descripción del videojuego..."
              required
            />
          </div>
        </div>

        <div className="seccion-formulario">
          <h3>Contenido multimedia</h3>

          <div className="campo-juego">
            <label>
              <FaImage /> URL de la imagen
            </label>

            <input
              name="image"
              type="url"
              value={formulario.image}
              onChange={manejarCambio}
              placeholder="https://..."
              required
            />

            {formulario.image && (
              <div className="vista-imagen">
                <img
                  src={formulario.image}
                  alt="Vista previa"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>

          <div className="campo-juego">
            <label>
              <FaYoutube /> ID del video de YouTube
            </label>

            <input
              name="video"
              value={formulario.video}
              onChange={manejarCambio}
              placeholder="Ej. dQw4w9WgXcQ"
            />

            <small>
              Ingresa solamente el ID del video, no el enlace completo.
            </small>
          </div>
        </div>

        <div className="acciones-formulario">

          <button
            type="button"
            className="cancelar-juego"
            onClick={onCancelar}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="guardar-juego"
          >
            <FaSave />
            {juegoEditar ? "Guardar cambios" : "Agregar juego"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default AddGame;
