
import { useEffect, useState } from "react";
import {
  FaGamepad,
  FaSearch,
  FaTimes,
  FaEdit,
  FaTrash,
  FaHeart,
} from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";

import "./App.css";
import AddGame from "./pages/AddGame";

import {
  obtenerJuegos,
  agregarJuego,
  actualizarJuego,
  eliminarJuego,
} from "./services/gameService";

function App() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [juegos, setJuegos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState("Todas");
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
  const [juegoEditando, setJuegoEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mostrarFavoritos, setMostrarFavoritos] = useState(false);

  // Cargar favoritos guardados
  const [favoritos, setFavoritos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("gameworld_favoritos")) || [];
    } catch {
      return [];
    }
  });

  // Guardar favoritos en el navegador
  useEffect(() => {
    localStorage.setItem(
      "gameworld_favoritos",
      JSON.stringify(favoritos)
    );
  }, [favoritos]);

  // Cargar juegos desde el servidor
  useEffect(() => {
    const cargarJuegos = async () => {
      try {
        const datos = await obtenerJuegos();
        setJuegos(datos);
      } catch {
        setError("No se pudieron cargar los juegos. Verifica el servidor.");
      } finally {
        setCargando(false);
      }
    };

    cargarJuegos();
  }, []);

  // Agregar o actualizar
  const guardarJuego = async (nuevoJuego) => {
    try {
      if (juegoEditando) {
        const juegoActualizado = await actualizarJuego(
          juegoEditando.id,
          nuevoJuego
        );

        setJuegos((prev) =>
          prev.map((juego) =>
            juego.id === juegoEditando.id
              ? juegoActualizado
              : juego
          )
        );
      } else {
        const juegoGuardado = await agregarJuego(nuevoJuego);
        setJuegos((prev) => [...prev, juegoGuardado]);
      }

      setMostrarFormulario(false);
      setJuegoEditando(null);
      setBusqueda("");
      setCategoriaSeleccionada("Todas");
      setMostrarFavoritos(false);
      setError("");
    } catch {
      setError("No se pudo guardar el juego.");
    }
  };

  // Abrir formulario
  const abrirFormulario = () => {
    setJuegoEditando(null);
    setMostrarFormulario(true);
    setJuegoSeleccionado(null);
  };

  // Editar
  const editarJuego = (game) => {
    setJuegoEditando(game);
    setMostrarFormulario(true);
    setJuegoSeleccionado(null);
  };

  // Cancelar
  const cancelarFormulario = () => {
    setMostrarFormulario(false);
    setJuegoEditando(null);
  };

  // Eliminar
  const eliminarJuegoLocal = async (id) => {
    const confirmar = window.confirm(
      "¿Estás seguro de que deseas eliminar este juego?"
    );

    if (!confirmar) return;

    try {
      await eliminarJuego(id);

      setJuegos((prev) => prev.filter((juego) => juego.id !== id));

      setFavoritos((prev) => prev.filter((fav) => fav !== id));

      if (juegoSeleccionado?.id === id) {
        setJuegoSeleccionado(null);
      }

      setError("");
    } catch {
      setError("No se pudo eliminar el juego.");
    }
  };

  // Agregar o quitar favorito
  const alternarFavorito = (id) => {
    setFavoritos((prev) =>
      prev.includes(id)
        ? prev.filter((fav) => fav !== id)
        : [...prev, id]
    );
  };

  // Categorías
  const categorias = [
    "Todas",
    ...new Set(juegos.map((juego) => juego.category)),
  ];

  // Filtrar catálogo
  const juegosFiltrados = juegos.filter((juego) => {
    const coincideBusqueda =
      juego.title.toLowerCase().includes(busqueda.toLowerCase()) ||
      juego.category.toLowerCase().includes(busqueda.toLowerCase()) ||
      juego.developer.toLowerCase().includes(busqueda.toLowerCase()) ||
      juego.platform.toLowerCase().includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoriaSeleccionada === "Todas" ||
      juego.category === categoriaSeleccionada;

    const coincideFavorito =
      !mostrarFavoritos || favoritos.includes(juego.id);

    return coincideBusqueda && coincideCategoria && coincideFavorito;
  });

  return (
    <div className="min-h-screen bg-[#09090f] text-white">

      {/* NAVBAR */}
      <nav className="flex flex-wrap items-center justify-between gap-4 px-8 py-5 bg-[#111827] border-b border-blue-900">

        <h1 className="text-2xl font-bold text-blue-500 flex items-center gap-2">
          <FaGamepad />
          GAMEWORLD
        </h1>

        <div className="flex flex-wrap gap-4 items-center">
          <a href="#inicio" className="hover:text-blue-400">
            Inicio
          </a>

          <a href="#juegos" className="hover:text-blue-400">
            Juegos
          </a>

          <a href="#categorias" className="hover:text-blue-400">
            Categorías
          </a>

          {/* FAVORITOS */}
          <button
            onClick={() => {
              setMostrarFavoritos(!mostrarFavoritos);
              setCategoriaSeleccionada("Todas");
              setBusqueda("");
              setMostrarFormulario(false);
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
              mostrarFavoritos
                ? "bg-rose-600 text-white"
                : "text-rose-400 hover:bg-rose-900/30"
            }`}
          >
            <FaHeart />
            Favoritos ({favoritos.length})
          </button>

          <button
            onClick={abrirFormulario}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Agregar juego
          </button>
        </div>
      </nav>

      {/* ERROR */}
      {error && (
        <div className="mx-6 mt-5 p-4 bg-red-900/30 border border-red-500 rounded-lg text-red-300">
          {error}
        </div>
      )}

      {/* FORMULARIO */}
      {mostrarFormulario ? (
        <AddGame
          onAgregar={guardarJuego}
          onCancelar={cancelarFormulario}
          juegoEditar={juegoEditando}
        />
      ) : (
        <>
          {/* INICIO */}
          <section
            id="inicio"
            className="px-8 py-20 text-center bg-gradient-to-b from-blue-950 to-[#09090f]"
          >
            <h2 className="text-5xl font-bold mb-5">
              Bienvenido a <span className="text-blue-500">GAMEWORLD</span>
            </h2>

            <p className="text-gray-300 max-w-2xl mx-auto">
              Explora, descubre y administra tu colección de videojuegos favoritos.
            </p>
          </section>

          {/* CATEGORÍAS */}
          {!mostrarFavoritos && (
            <section id="categorias" className="px-8 py-8">
              <h2 className="text-2xl font-bold mb-5 text-blue-400">
                Categorías
              </h2>

              <div className="flex flex-wrap gap-3">
                {categorias.map((categoria) => (
                  <button
                    key={categoria}
                    onClick={() => setCategoriaSeleccionada(categoria)}
                    className={`px-4 py-2 rounded-lg ${
                      categoriaSeleccionada === categoria
                        ? "bg-blue-600"
                        : "bg-gray-800 hover:bg-gray-700"
                    }`}
                  >
                    {categoria}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* CATÁLOGO */}
          <section id="juegos" className="px-8 py-6">

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-3xl font-bold">
                {mostrarFavoritos ? (
                  <span className="text-rose-400 flex items-center gap-3">
                    <FaHeart />
                    Mis favoritos
                  </span>
                ) : (
                  <>
                    <span className="text-blue-500">Catálogo</span> de juegos
                  </>
                )}
              </h2>
            </div>

            {/* BUSCADOR */}
            <div className="relative max-w-xl mb-8">
              <FaSearch className="absolute left-4 top-4 text-gray-400" />

              <input
                type="text"
                placeholder="Buscar juego, categoría, plataforma..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-blue-500 outline-none"
              />
            </div>

            {/* JUEGOS */}
            {cargando ? (
              <p className="text-gray-400">Cargando juegos...</p>
            ) : juegosFiltrados.length === 0 ? (
              <div className="text-center py-16">
                <FaHeart className="mx-auto text-4xl text-gray-700 mb-4" />

                <p className="text-gray-400">
                  {mostrarFavoritos
                    ? "Todavía no tienes juegos favoritos."
                    : "No se encontraron juegos."}
                </p>

                {mostrarFavoritos && (
                  <button
                    onClick={() => setMostrarFavoritos(false)}
                    className="mt-5 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
                  >
                    Explorar catálogo
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {juegosFiltrados.map((game) => (
                  <div
                    key={game.id}
                    className="bg-[#111827] border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500 transition"
                  >

                    {/* IMAGEN Y FAVORITO */}
                    <div className="relative">
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-full h-56 object-cover"
                      />

                      <button
                        onClick={() => alternarFavorito(game.id)}
                        title={
                          favoritos.includes(game.id)
                            ? "Quitar de favoritos"
                            : "Agregar a favoritos"
                        }
                        className={`absolute top-3 right-3 w-11 h-11 rounded-full flex items-center justify-center text-xl shadow-lg transition ${
                          favoritos.includes(game.id)
                            ? "bg-rose-600 text-white"
                            : "bg-black/70 text-white hover:bg-rose-600"
                        }`}
                      >
                        {favoritos.includes(game.id) ? (
                          <FaHeart />
                        ) : (
                          <FaRegHeart />
                        )}
                      </button>
                    </div>

                    {/* INFORMACIÓN */}
                    <div className="p-5">
                      <h3 className="text-xl font-bold mb-2">
                        {game.title}
                      </h3>

                      <p className="text-blue-400 mb-2">
                        {game.category}
                      </p>

                      <p className="text-gray-400 text-sm mb-4">
                        {game.platform} | {game.year}
                      </p>

                      <button
                        onClick={() => setJuegoSeleccionado(game)}
                        className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg mb-3"
                      >
                        Ver juego
                      </button>

                      <div className="flex gap-2">
                        <button
                          onClick={() => editarJuego(game)}
                          className="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded-lg flex justify-center items-center gap-2"
                        >
                          <FaEdit />
                          Editar
                        </button>

                        <button
                          onClick={() => eliminarJuegoLocal(game.id)}
                          className="flex-1 bg-red-700 hover:bg-red-800 py-2 rounded-lg flex justify-center items-center gap-2"
                        >
                          <FaTrash />
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* MODAL DETALLES */}
      {juegoSeleccionado && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto">

          <div className="bg-[#111827] border border-blue-800 rounded-xl w-full max-w-3xl p-6 relative my-auto">

            <button
              onClick={() => setJuegoSeleccionado(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <FaTimes size={22} />
            </button>

            {/* FAVORITO EN MODAL */}
            <button
              onClick={() => alternarFavorito(juegoSeleccionado.id)}
              className={`absolute top-4 right-14 flex items-center gap-2 px-3 py-2 rounded-lg ${
                favoritos.includes(juegoSeleccionado.id)
                  ? "bg-rose-600 text-white"
                  : "bg-gray-800 text-rose-400 hover:bg-rose-900"
              }`}
            >
              <FaHeart />
              {favoritos.includes(juegoSeleccionado.id)
                ? "Favorito"
                : "Agregar"}
            </button>

            <h2 className="text-3xl font-bold text-blue-400 mb-5 pr-8">
              {juegoSeleccionado.title}
            </h2>

            <img
              src={juegoSeleccionado.image}
              alt={juegoSeleccionado.title}
              className="w-full max-h-80 object-cover rounded-lg mb-5"
            />

            <div className="space-y-3 text-gray-300">
              <p>
                <strong className="text-white">Desarrollador:</strong>{" "}
                {juegoSeleccionado.developer}
              </p>

              <p>
                <strong className="text-white">Plataforma:</strong>{" "}
                {juegoSeleccionado.platform}
              </p>

              <p>
                <strong className="text-white">Categoría:</strong>{" "}
                {juegoSeleccionado.category}
              </p>

              <p>
                <strong className="text-white">Año:</strong>{" "}
                {juegoSeleccionado.year}
              </p>

              <p>
                <strong className="text-white">Descripción:</strong>{" "}
                {juegoSeleccionado.description}
              </p>
            </div>

            {juegoSeleccionado.video && (
              <div className="mt-6">
                <h3 className="text-xl font-bold text-blue-400 mb-3">
                  Video del juego
                </h3>

                <div className="aspect-video">
                  <iframe
                    className="w-full h-full rounded-lg"
                    src={`https://www.youtube-nocookie.com/embed/${juegoSeleccionado.video}`}
                    title={`Video de ${juegoSeleccionado.title}`}
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            <button
              onClick={() => setJuegoSeleccionado(null)}
              className="mt-6 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="text-center py-8 mt-10 border-t border-gray-800 text-gray-500">
        <p>GAMEWORLD - Tu mundo de videojuegos</p>
      </footer>
    </div>
  );
}

export default App;
