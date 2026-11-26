const API_URL = "http://localhost:3000/games";

// Obtener todos los juegos
export const obtenerJuegos = async () => {
  const respuesta = await fetch(API_URL);
  return await respuesta.json();
};

// Agregar un juego
export const agregarJuego = async (juego) => {
  const respuesta = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(juego),
  });

  return await respuesta.json();
};

// Editar un juego
export const actualizarJuego = async (id, juego) => {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(juego),
  });

  return await respuesta.json();
};

// Eliminar un juego
export const eliminarJuego = async (id) => {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return respuesta.ok;
};