import React from 'react';
import Hero from '../components/sections/Hero';

const VIUSITE_LOGO = '/logo-viusite.png';

const Home = () => {
  return (
    <>
      <Hero />

      <section
        id="quienes-somos"
        className="border-t border-slate-200 bg-white py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex rounded-full border border-[#1F4E8C]/15 bg-[#1F4E8C]/5 px-4 py-2 text-sm font-medium text-[#1F4E8C]">
                Quiénes Somos
              </span>

              <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Experiencia, metodología y visión práctica para la construcción
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Somos una empresa respaldada por más de dos décadas de experiencia
                en el ámbito de la construcción de proyectos tanto en altura como en
                extensión. Nuestra especialización se centra en la implementación de
                metodologías Lean-BIM, fundamentales para nuestro enfoque de trabajo.
              </p>

              <p className="mt-4 text-lg leading-8 text-slate-600">
                Trabajamos con una mirada práctica orientada a mejorar la
                interpretación del proyecto, apoyar al equipo de obra y facilitar un
                proceso constructivo más eficiente y mejor coordinado.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="text-3xl font-bold text-[#1F4E8C]">+20 años</div>
                  <p className="mt-2 text-sm text-slate-600">
                    Experiencia en proyectos de construcción
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="text-3xl font-bold text-[#1F4E8C]">Lean-BIM</div>
                  <p className="mt-2 text-sm text-slate-600">
                    Especialización aplicada a productividad y control
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="text-3xl font-bold text-[#1F4E8C]">4D</div>
                  <p className="mt-2 text-sm text-slate-600">
                    Visualización del proyecto en espacio y tiempo
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="text-3xl font-bold text-[#1F4E8C]">BIM</div>
                  <p className="mt-2 text-sm text-slate-600">
                    Coordinación, modelado y soporte técnico
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="objetivo"
        className="border-t border-slate-200 bg-slate-50 py-24"
      >
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <span className="inline-flex rounded-full border border-[#1F4E8C]/15 bg-[#1F4E8C]/5 px-4 py-2 text-sm font-medium text-[#1F4E8C]">
            Objetivo
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Maximizar productividad desde etapas tempranas del proyecto
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Nuestro objetivo primordial es maximizar la productividad en etapas
            tempranas del proyecto mediante una interpretación precisa de la
            información, guiando de manera efectiva al equipo de obra y apoyando
            decisiones con una visión más clara del proceso constructivo.
          </p>
        </div>
      </section>

      <section
        id="servicios"
        className="border-t border-slate-200 bg-white py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-[#1F4E8C]/15 bg-[#1F4E8C]/5 px-4 py-2 text-sm font-medium text-[#1F4E8C]">
              Nuestros Servicios
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Servicios orientados a planificación, coordinación y visualización
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Integramos programación, BIM y simulación constructiva para entregar
              herramientas concretas de análisis, coordinación y comunicación.
            </p>

            <a
              href="https://www.viusite.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 shadow-sm transition hover:border-[#1F4E8C]/20 hover:bg-[#1F4E8C]/[0.03]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white p-2">
                <img
                  src={VIUSITE_LOGO}
                  alt="ViuSite"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="flex flex-col text-left">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1F4E8C]/80">
                  Partner estratégico
                </span>
                <span className="text-sm font-semibold text-slate-900 md:text-base">
                  En alianza con ViuSite
                </span>
              </div>

              <span className="ml-1 text-[#1F4E8C]">↗</span>
            </a>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1F4E8C]">
                Servicio 01
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">
                Planificación 4D
              </h3>
              <p className="mt-4 text-slate-600">
                Integramos la programación tradicional de obra con el modelo BIM para
                generar una simulación visual del avance del proyecto en el tiempo.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>• Programación de obra gruesa</li>
                <li>• Programación de terminaciones y subterráneos</li>
                <li>• Creación de ciclos de hormigonado</li>
                <li>• Carga de recursos y costos</li>
                <li>• Curva S general del proyecto</li>
                <li>• Videos cortos de planificación 4D</li>
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1F4E8C]">
                Servicio 02
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">
                Modelado y Coordinación BIM
              </h3>
              <p className="mt-4 text-slate-600">
                Desarrollamos modelado BIM con foco técnico y coordinativo para
                arquitectura, estructuras, instalaciones y obras exteriores.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>• Arquitectura</li>
                <li>• Estructuras</li>
                <li>• Instalaciones</li>
                <li>• Urbanizaciones</li>
                <li>• Pavimentaciones</li>
              </ul>
            </article>

            <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1F4E8C]">
                Servicio 03
              </div>
              <h3 className="text-2xl font-semibold text-slate-900">
                Simulaciones Constructivas 4D
              </h3>
              <p className="mt-4 text-slate-600">
                Visualizaciones realistas del proceso constructivo para anticipar
                conflictos, ordenar la ejecución y comunicar decisiones con claridad.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li>• Secuencia real de ejecución</li>
                <li>• Detección de interferencias</li>
                <li>• Variables operativas</li>
                <li>• Decisiones informadas</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section
        id="beneficios"
        className="border-t border-slate-200 bg-slate-50 py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-[#1F4E8C]/15 bg-[#1F4E8C]/5 px-4 py-2 text-sm font-medium text-[#1F4E8C]">
              Beneficios
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Valor real para tus proyectos
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              'Mayor productividad en etapas tempranas',
              'Mejor interpretación de la información del proyecto',
              'Apoyo más efectivo al equipo de obra',
              'Detección anticipada de interferencias',
              'Comunicación visual clara para equipos y gerencias',
              'Mayor control sobre secuencia y toma de decisiones',
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-700 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contacto"
        className="border-t border-slate-200 bg-white py-24"
      >
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <span className="inline-flex rounded-full border border-[#1F4E8C]/15 bg-[#1F4E8C]/5 px-4 py-2 text-sm font-medium text-[#1F4E8C]">
            Contacto
          </span>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Conversemos tu proyecto
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Si quieres mejorar la planificación, la coordinación BIM o la
            visualización constructiva de tu proyecto, podemos ayudarte a definir
            una solución clara y aplicable.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/56975114550?text=Hola%2C%20vi%20la%20web%20de%20Syncroniza%20y%20me%20gustar%C3%ADa%20solicitar%20una%20reuni%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#1F4E8C] px-7 py-4 text-base font-semibold text-white transition hover:scale-[1.02] hover:bg-[#163A67]"
            >
              Solicitar reunión por WhatsApp
            </a>

            <a
              href="mailto:contacto@syncroniza.cl"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-800 transition hover:border-[#1F4E8C]/30 hover:text-[#1F4E8C]"
            >
              contacto@syncroniza.cl
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
