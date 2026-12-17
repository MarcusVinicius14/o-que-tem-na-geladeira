import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useFavoritas } from '../../context/FavoritasContext';
import Tooltip from '../Tooltip/Tooltip';
import './Header.css';

const LINKS = [
  { para: '/', rotulo: 'Início', fim: true },
  { para: '/ingredientes', rotulo: 'Minha geladeira' },
  { para: '/favoritas', rotulo: 'Favoritas', contador: true },
];

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { favoritas } = useFavoritas();

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="header">
      <div className="container header__conteudo">
        <Link to="/" className="header__logo" onClick={fecharMenu}>
          <span className="header__logo-icone" aria-hidden="true">
            🧊
          </span>
          <span>
            O que tem na <strong>geladeira?</strong>
          </span>
        </Link>

        <button
          type="button"
          className="header__menu-botao"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        >
          {menuAberto ? '✕' : '☰'}
        </button>

        <nav id="menu-principal" className={`header__nav ${menuAberto ? 'header__nav--aberta' : ''}`}>
          {LINKS.map((link) => (
            <NavLink
              key={link.para}
              to={link.para}
              end={link.fim}
              onClick={fecharMenu}
              className={({ isActive }) => `header__link ${isActive ? 'header__link--ativo' : ''}`}
            >
              {link.rotulo}
              {link.contador && favoritas.length > 0 && (
                <Tooltip texto={`${favoritas.length} receita(s) salva(s)`} posicao="baixo" alinhamento="fim">
                  <span className="header__contador">{favoritas.length}</span>
                </Tooltip>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
