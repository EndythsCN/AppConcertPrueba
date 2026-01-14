import { useEffect, useState } from "react";

export function useUsuario() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    try {
      const respuesta = await fetch("https://randomuser.me/api/?results=50");
      const json = await respuesta.json();
      setUsuarios(json.results);
    } catch (err) {
      setError(err);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  return { usuarios, cargando, error, refetch: obtenerUsuarios };
}
