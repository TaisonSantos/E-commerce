
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
  FaArrowUp,
} from "react-icons/fa";

const redesSociais = [
  {
    nome: "GitHub",
    url: "https://github.com/Tailson-Santos",
    Icone: FaGithub,
  },
  {
    nome: "LinkedIn",
    url: "https://www.linkedin.com/in/tailson-moraes-355b49451/",
    Icone: FaLinkedin,
  },
  {
    nome: "Instagram",
    url: "https://www.instagram.com/tailson.dev?cnvx=MTY0ejhmeXd2dTJ0Ng==",
    Icone: FaInstagram,
  },
];

const navegacao = [
  { nome: "Início", caminho: "/" },
  { nome: "Carrinho", caminho: "/carrinho" },
  { nome: "Login", caminho: "/login" },
  { nome: "Cadastro", caminho: "/cadastro" },
];

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer id="footer" className="scroll-mt-4 bg-[var(--color-muted)] border-t-4 border-green-700/70 shadow-[0_-12px_32px_rgba(18,18,43,0.12)]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">

        <div className="grid min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:gap-12">

          {/* Identidade */}
          <div>
            <Link
              to="/"
              className="inline-block text-2xl font-bold tracking-tight text-gray-900"
            >
              Fake<span className="text-green-600">Store</span>.
            </Link>

            <p className="text-gray-600 text-sm leading-relaxed mt-4 max-w-sm">
              Uma experiência de compra simples e intuitiva,
              desenvolvida com tecnologias modernas do ecossistema React.
            </p>

            {/* Redes sociais */}
            <div className="flex items-center gap-3 mt-6">
              {redesSociais.map(({ nome, url, Icone }) => (
                <a
                  key={nome}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={nome}
                  className="
                    w-10 h-10
                    flex items-center justify-center
                    rounded-full
                    bg-white
                    text-gray-600
                    border border-gray-200
                    hover:bg-green-600
                    hover:text-white
                    hover:border-green-600
                    hover:-translate-y-1
                    transition-all duration-300
                  "
                >
                  <Icone size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">
              Navegação
            </h3>

            <ul className="flex flex-col gap-3">
              {navegacao.map((item) => (
                <li key={item.caminho}>
                  <Link
                    to={item.caminho}
                    className="
                      text-sm text-gray-600
                      hover:text-green-600
                      hover:translate-x-1
                      inline-block
                      transition-all duration-200
                    "
                  >
                    {item.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-5">
              Entre em contato
            </h3>

            <div className="flex flex-col gap-4">

              <a
                href="mailto:contato@tailson.dev"
                className="flex min-w-0 items-center gap-3 break-all text-sm text-gray-600 transition hover:text-green-600 sm:break-normal"
              >
                <FaEnvelope className="text-green-600" size={17} />
                contato@tailson.dev
              </a>

              <a
                href="https://wa.me/5571987872932"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-600 transition hover:text-green-600"
              >
                <FaWhatsapp className="text-green-600" size={19} />
                (71) 98787-2932
              </a>

            </div>
          </div>

        </div>

        {/* Separador */}
        <div className="border-t border-gray-200 mt-12 pt-6">

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

            <p className="text-sm text-gray-500 text-center">
              © {ano} FakeStore. Todos os direitos reservados.
            </p>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              Desenvolvido com
              <span className="font-semibold text-gray-700">
                React
              </span>
              <span className="text-green-600">♥</span>
            </div>

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              aria-label="Voltar ao topo"
              className="
                flex items-center gap-2
                text-sm text-gray-600
                hover:text-green-600
                transition
              "
            >
              Voltar ao topo
              <FaArrowUp size={13} />
            </button>

          </div>
        </div>

      </div>
    </footer>
  );
}
