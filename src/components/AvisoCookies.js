import React, { useState } from "react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "aviso-sin-cookies-visto";

export const AvisoCookies = () => {
  const [isVisible, setIsVisible] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) !== "true";
  });

  const handleClose = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <aside className="aviso-cookies" role="status" aria-label="Aviso sobre cookies">
      <p>
        <strong>Esta web no utiliza cookies</strong>
        No utilizamos cookies para realizar seguimiento, mostrar publicidad ni
        analizar tu navegación. Para
        más información sobre el tratamiento de datos personales, consulta
        nuestra <Link className="legal-link" to="/aviso-legal"><strong>Política de Privacidad</strong>.</Link>
      </p>
      <button type="button" onClick={handleClose}>
        Entendido
      </button>
    </aside>
  );
};
