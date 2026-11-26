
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

  const inputEstilo =
    "w-full px-4 py-3 bg-[#09090f] border border-gray-700 rounded-xl text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition";

  return (
    <div className="min-h-screen bg-[#09090f] px-4 py-10 text-white">

      <div className="max-w-4xl mx-auto">

        {/* VOLVER */}
        <button
          type="button"
          onClick={onCancelar}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 text-blue-300 hover:bg-gray-700 transition mb-8"
        >
          <FaArrowLeft />
          Volver al catálogo
        </button>

        {/* ENCABEZADO */}
        <div className="flex items-center gap-4 mb-8">

          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-900/40 border border-blue-800 text-blue-400 text-3xl">
            <FaGamepad />
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-blue-400">
              {juegoEditar ? "Editar videojuego" : "Nuevo videojuego"}
            </h2>

            <p className="text-gray-400 mt-2">
              {juegoEditar
                ? "Modifica los datos de tu videojuego."
                : "Completa los datos para registrar un juego."}
            </p>
          </div>
        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={manejarEnvio}
          className="bg-[#111827] border border-gray-800 rounded-2xl p-5 md:p-8 shadow-xl"
        >

          {/* INFORMACIÓN GENERAL */}
          <div className="mb-8">

            <h3 className="text-lg font-bold text-blue-300 border-b border-gray-800 pb-4 mb-6">
              Información general
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Nombre del juego
                </label>

                <input
                  name="title"
                  value={formulario.title}
                  onChange={manejarCambio}
                  placeholder="Ej. Minecraft"
                  className={inputEstilo}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Desarrollador
                </label>

                <input
                  name="developer"
                  value={formulario.developer}
                  onChange={manejarCambio}
                  placeholder="Ej. Mojang Studios"
                  className={inputEstilo}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Plataforma
                </label>

                <input
                  name="platform"
                  value={formulario.platform}
                  onChange={manejarCambio}
                  placeholder="Ej. PC"
                  className={inputEstilo}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Categoría
                </label>

                <input
                  name="category"
                  value={formulario.category}
                  onChange={manejarCambio}
                  placeholder="Ej. Aventura"
                  className={inputEstilo}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Año de lanzamiento
                </label>

                <input
                  name="year"
                  type="number"
                  value={formulario.year}
                  onChange={manejarCambio}
                  min="1970"
                  max="2100"
                  placeholder="Ej. 2025"
                  className={inputEstilo}
                  required
                />
              </div>

            </div>
          </div>

          {/* DESCRIPCIÓN */}
          <div className="mb-8">

            <h3 className="text-lg font-bold text-blue-300 border-b border-gray-800 pb-4 mb-6">
              Descripción
            </h3>

            <label className="block text-sm font-semibold text-gray-300 mb-2">
              Descripción del videojuego
            </label>

            <textarea
              name="description"
              value={formulario.description}
              onChange={manejarCambio}
              placeholder="Describe el videojuego..."
              className={`${inputEstilo} min-h-[140px] resize-y`}
              required
            />
          </div>

          {/* MULTIMEDIA */}
          <div className="mb-8">

            <h3 className="text-lg font-bold text-blue-300 border-b border-gray-800 pb-4 mb-6">
              Contenido multimedia
            </h3>

            <div className="mb-6">

              <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                <FaImage className="text-blue-400" />
                URL de la imagen
              </label>

              <input
                name="image"
                type="url"
                value={formulario.image}
                onChange={manejarCambio}
                placeholder="https://..."
                className={inputEstilo}
                required
              />

              {formulario.image && (
                <div className="mt-4 bg-black/30 border border-gray-700 rounded-xl overflow-hidden">
                  <img
                    src={formulario.image}
                    alt="Vista previa del juego"
                    className="w-full max-h-72 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>

            <div>

              <label className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-2">
                <FaYoutube className="text-red-400" />
                ID del video de YouTube
              </label>

              <input
                name="video"
                value={formulario.video}
                onChange={manejarCambio}
                placeholder="Ej. dQw4w9WgXcQ"
                className={inputEstilo}
              />

              <p className="text-xs text-gray-500 mt-2">
                Escribe únicamente el ID del video.
              </p>
            </div>

          </div>

          {/* BOTONES */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-4 border-t border-gray-800 pt-6">

            <button
              type="button"
              onClick={onCancelar}
              className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold transition"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition"
            >
              <FaSave />
              {juegoEditar ? "Guardar cambios" : "Agregar juego"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default AddGame;
