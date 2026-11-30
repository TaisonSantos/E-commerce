import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";

import { AppContext } from "../../../app/providers/AppContext";

export function RotaProtegida({ children }) {
  const { authReady, user } = useContext(AppContext);
  const location = useLocation();

  if (!authReady) return null;

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
