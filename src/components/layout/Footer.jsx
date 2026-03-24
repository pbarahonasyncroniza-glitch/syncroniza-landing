import React from 'react';

const LOGO_URL = '/logo-syncroniza.png';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
          <a href="#inicio" className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Syncroniza" className="h-10 w-auto object-contain md:h-12" />
          <span className="text-lg font-bold tracking-[0.18em] text-[#1F4E8C]">
            SYNCRONIZA
        </span>
</a>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
              Soluciones orientadas a planificación 4D, coordinación BIM y
              simulaciones constructivas para mejorar productividad, control y
              comunicación en proyectos de construcción.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">
              Navegación
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li>
                <a href="#inicio" className="transition hover:text-[#1F4E8C]">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#quienes-somos" className="transition hover:text-[#1F4E8C]">
                  Quiénes Somos
                </a>
              </li>
              <li>
                <a href="#servicios" className="transition hover:text-[#1F4E8C]">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#beneficios" className="transition hover:text-[#1F4E8C]">
                  Beneficios
                </a>
              </li>
              <li>
                <a href="#contacto" className="transition hover:text-[#1F4E8C]">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-900">
              Contacto
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li>contacto@syncroniza.cl</li>
              <li>+56 9 7511 4550</li>
              <li>Santiago, Chile</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          © 2026 Syncroniza. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
