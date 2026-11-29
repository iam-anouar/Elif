import { useEffect, useState } from "react";

// Devuelve el valor, pero solo cuando lleva "espera" milisegundos sin cambiar.
// Así no se hace una petición por cada tecla que se pulsa.
export function useDebounce<T>(valor: T, espera = 400): T {
  const [valorRetrasado, setValorRetrasado] = useState(valor);

  useEffect(() => {
    const temporizador = setTimeout(() => setValorRetrasado(valor), espera);

    // Limpieza: si el valor cambia antes de tiempo, se cancela la espera anterior
    return () => clearTimeout(temporizador);
  }, [valor, espera]);

  return valorRetrasado;
}