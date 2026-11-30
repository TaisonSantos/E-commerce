import { Link } from "react-router-dom";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

export function Footer() {
  return (
    <footer id="footer" className="scroll-mt-4 bg-[var(--color-muted)] border-t-4 border-green-700/70 shadow-[0_-12px_32px_rgba(18,18,43,0.12)]">
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-8
          flex
          flex-col
          md:flex-row
          justify-between
          gap-8
        "
      >
        <div>
          <h2 className="text-xl font-bold">FakeStore</h2>

          <p className="text-gray-600 mt-2 max-w-sm">
            Projeto desenvolvido com React, Context API e consumo de API.
          </p>

          <div className="flex gap-4 mt-4 text-2xl">
            <a
              href="https://github.com/TaisonSantos"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/tailson-moraes-355b49451/"
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/tailson.dev?cnvx=MTY0ejhmeXd2dTJ0Ng=="
              target="_blank"
              rel="noreferrer"
              className="hover:scale-110 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Navegação</h3>

          <ul className="flex flex-col gap-2">
            <li>
              <Link to="/" className="hover:text-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700 rounded-sm">
                Home
              </Link>
            </li>

            <li>
              <Link to="/carrinho" className="hover:text-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700 rounded-sm">
                Carrinho
              </Link>
            </li>

            <li>
              <Link to="/login" className="hover:text-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700 rounded-sm">
                Login
              </Link>
            </li>
            <li>
              <Link to="/cadastro" className="hover:text-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-700 rounded-sm">
                Criar conta
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Contato</h3>
          <span>Email:</span>
          <p>contato@tailson.dev</p>
          <span>Fone:</span><a href="https://wa.me/5571987872932" target="_blank" rel="noopener noreferrer"><p>(71)98787-2932</p></a>
        </div>
      </div>

      <div
        className="
          border-t
          text-center
          py-4
          text-sm
          text-gray-600
        "
      >
        © {new Date().getFullYear()} FakeStore - Desenvolvido com React.
      </div>
    </footer>
  );
}
