import React from 'react';

const LOGO_URL = '/logo-syncroniza.png';
const WHATSAPP_URL =
  'https://wa.me/56975114550?text=Hola%2C%20vi%20la%20web%20de%20Syncroniza%20y%20me%20gustar%C3%ADa%20solicitar%20una%20reuni%C3%B3n.';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-white pt-32 pb-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(31,78,140,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(31,78,140,0.06),transparent_30%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit rounded-full border border-[#1F4E8C]/15 bg-[#1F4E8C]/5 px-4 py-2 text-sm font-medium text-[#1F4E8C]">
            Lean-BIM · Planificación 4D · Simulación Constructiva
          </span>

          <a href="#inicio" className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Syncroniza" className="h-10 w-auto object-contain md:h-12" />
            <span className="text-lg font-bold tracking-[0.18em] text-[#1F4E8C]">
              SYNCRONIZA
          </span>
</a>


          <h1 className="mt-8 max-w-4xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Planificación 4D y metodología Lean-BIM para construir con más control
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
            Ayudamos a maximizar la productividad en etapas tempranas del proyecto
            mediante interpretación precisa, coordinación BIM y simulaciones
            visuales que apoyan decisiones reales en obra.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#1F4E8C] px-7 py-4 text-base font-semibold text-white transition hover:scale-[1.02] hover:bg-[#163A67]"
            >
              Solicitar reunión
            </a>

            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-800 transition hover:border-[#1F4E8C]/30 hover:text-[#1F4E8C]"
            >
              Ver servicios
            </a>
          </div>

          <div className="mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-2xl font-bold text-[#1F4E8C]">+20 años</div>
              <p className="mt-2 text-sm text-slate-600">Experiencia en construcción</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-2xl font-bold text-[#1F4E8C]">Lean-BIM</div>
              <p className="mt-2 text-sm text-slate-600">Metodología aplicada</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-2xl font-bold text-[#1F4E8C]">4D</div>
              <p className="mt-2 text-sm text-slate-600">Visualización del proyecto</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center">
          <div className="w-full rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Syncroniza</p>
                  <h3 className="text-xl font-semibold text-slate-900">
                    Servicios para mayor productividad
                  </h3>
                </div>

                <span className="rounded-full border border-[#1F4E8C]/15 bg-[#1F4E8C]/5 px-3 py-1 text-xs font-medium text-[#1F4E8C]">
                  Enfoque técnico
                </span>
              </div>

              <div className="space-y-4">
                {[
                  'Planificación 4D',
                  'Modelado y Coordinación BIM',
                  'Simulaciones Constructivas 4D',
                  'Apoyo a decisiones en obra',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4"
                  >
                    <span className="text-sm text-slate-700">{item}</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1F4E8C]" />
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#1F4E8C]/10 bg-[#1F4E8C]/4 p-5">
                <p className="text-sm leading-7 text-slate-700">
                  Visualiza secuencias, detecta interferencias y comunica decisiones
                  con mayor claridad para tu equipo, gerencias y clientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
