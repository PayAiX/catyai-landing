import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Redirecționare către o adresă externă, cu parametrii din URL păstrați (utm_*, gclid),
// ca atribuirea campaniilor să nu se piardă la trecerea pe alt subdomeniu.
export default function ExternalRedirect({ to }) {
  const { search } = useLocation();
  useEffect(() => {
    window.location.replace(to + search);
  }, [to, search]);
  return null;
}
