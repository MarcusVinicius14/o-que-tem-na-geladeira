import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import Rodape from '../Rodape/Rodape';
import './Layout.css';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="layout">
      <Header />
      <main className="layout__principal">
        <Outlet />
      </main>
      <Rodape />
    </div>
  );
}
