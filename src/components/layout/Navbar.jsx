import React, { useEffect, useState } from 'react';

const LOGO_URL = '/logo-syncroniza.png';
const WHATSAPP_URL =
  'https://wa.me/56975114550?text=Hola%2C%20vi%20la%20web%20de%20Syncroniza%20y%20me%20gustar%C3%ADa%20solicitar%20una%20reuni%C3%B3n.';

const links = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Quiénes Somos', href: '#quienes-somos' },
  { label: 'Objetivo', href: '#objetivo' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Contacto', href: '#contacto' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md'
          : 'bg-white/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3">
        <a href="#inicio" className="flex items-center gap-3">
        <img src={LOGO_URL} alt="Syncroniza" className="h-10 w-auto object-contain md:h-12" />
        <span className="text-lg font-bold tracking-[0.18em] text-[#1F4E8C]">
        SYNCRONIZA
      </span>
</a>

        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-[#1F4E8C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#1F4E8C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#163A67]"
          >
            Solicitar reunión
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm md:hidden"
        >
          Menú
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-slate-700 transition hover:bg-slate-50 hover:text-[#1F4E8C]"
              >
                {link.label}
              </a>
            ))}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#1F4E8C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#163A67]"
            >
              Solicitar reunión
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
