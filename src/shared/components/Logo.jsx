import { Link } from "react-router-dom";

import logo from "../../assets/logo-removebg-preview.png";

export function Logo() {
  return (
    <Link to="/">
      <img
        src={logo}
        alt="TMS - página inicial"
        className="h-11 w-16 object-contain sm:h-14 sm:w-20"
      />
    </Link>
  );
}
