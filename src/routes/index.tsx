import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: EcoPalletHome,
})

function EcoPalletHome() {
  return (
    <div className="ecopallet-site">
      <Header />
      <main>
        <HeroSection />
        <InfoSection />
        <MisionVisionSection />
        <ValoresSection />
        <ServiciosSection />
        <TiposEsatibasSection />
        <TarifasSection />
        <ValorDiferencialSection />
        <ContactoSection />
      </main>
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#inicio" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2e7d32] to-[#66bb6a] flex items-center justify-center shadow-md">
              <span className="text-white text-lg font-bold">🌿</span>
            </div>
            <div>
              <span className="font-bold text-[#2e7d32] text-lg leading-tight block">EcoPallet</span>
              <span className="text-xs text-[#5d4037] leading-tight block">Logística S.A.S</span>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {['Inicio', 'Nosotros', 'Servicios', 'Estibas', 'Tarifas', 'Contacto'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-700 hover:text-[#2e7d32] transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#2e7d32] hover:after:w-full after:transition-all"
              >
                {item}
              </a>
            ))}
            <a
              href="#contacto"
              className="bg-[#2e7d32] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1b5e20] transition-colors shadow-sm"
            >
              Cotizar
            </a>
          </nav>
          {/* Mobile menu placeholder */}
          <button className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 40%, #5d4037 100%)',
      }}
    >
      {/* Wood texture overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(255,255,255,0.05) 2px,
            rgba(255,255,255,0.05) 4px
          ), repeating-linear-gradient(
            0deg,
            transparent,
            transparent 20px,
            rgba(93,64,55,0.3) 20px,
            rgba(93,64,55,0.3) 22px
          )`,
        }}
      />
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-[#66bb6a]/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[#2e7d32]/20 blur-3xl" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-16">
        {/* Logo badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="text-xl">🌿</span>
          <span className="text-white/90 text-sm font-medium">Cartagena-Bolívar, Colombia</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
          EcoPallet<br />
          <span className="text-[#a5d6a7]">Logística S.A.S</span>
        </h1>
        <p className="text-xl sm:text-2xl text-white/90 italic font-light mb-8">
          "Movemos tu carga, cuidamos el planeta"
        </p>
        <p className="text-base sm:text-lg text-white/75 max-w-2xl mx-auto mb-10">
          Soluciones logísticas sostenibles para la región Caribe colombiana. Fabricación, reparación y comercialización de estibas de alta calidad.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#servicios"
            className="bg-[#66bb6a] hover:bg-[#4caf50] text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            📦 Ver Servicios
          </a>
          <a
            href="#contacto"
            className="bg-white/10 hover:bg-white/20 border border-white/40 text-white font-semibold px-8 py-4 rounded-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1"
          >
            📞 Contáctanos
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <svg className="w-6 h-6 text-white/50 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  )
}

function InfoSection() {
  const items = [
    { icon: '🏢', label: 'Tipo de Sociedad', value: 'S.A.S — Sociedad por Acciones Simplificada' },
    { icon: '📋', label: 'CIIU', value: '5229 — Actividades complementarias al transporte\n1629 — Fabricación de productos de madera' },
    { icon: '📍', label: 'Sede Principal', value: 'Cartagena-Bolívar, Colombia' },
    { icon: '⏳', label: 'Duración', value: 'Indefinida' },
    { icon: '👤', label: 'Representante Legal', value: 'Heiner Baltazar — Gerente General' },
  ]

  return (
    <section id="nosotros" className="py-20 bg-[#f1f8e9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#2e7d32] text-sm font-semibold uppercase tracking-widest">Quiénes somos</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">Información General</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#c8e6c9] hover:shadow-md hover:border-[#66bb6a] transition-all duration-300 group"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <div className="text-xs text-[#2e7d32] font-semibold uppercase tracking-wide mb-1">{item.label}</div>
              <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{item.value}</div>
            </div>
          ))}
        </div>

        {/* Objeto Social */}
        <div className="mt-14 bg-white rounded-2xl p-8 shadow-sm border border-[#c8e6c9]">
          <h3 className="text-xl font-bold text-[#2e7d32] mb-5">🎯 Objeto Social Principal</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              'Fabricación, reparación y comercialización de estibas (pallets) de madera y plástico',
              'Servicios logísticos de almacenamiento y distribución',
              'Recolección y reciclaje de estibas',
              'Transporte de mercancías',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-3 bg-[#f1f8e9] rounded-lg">
                <span className="text-[#2e7d32] font-bold mt-0.5">✓</span>
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MisionVisionSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#2e7d32] text-sm font-semibold uppercase tracking-widest">Nuestra identidad</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">Misión & Visión</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative bg-gradient-to-br from-[#2e7d32] to-[#388e3c] rounded-2xl p-8 text-white overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -mr-10 -mt-10" />
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold mb-4">Misión</h3>
            <p className="text-white/90 leading-relaxed">
              Brindar soluciones logísticas sostenibles y eficientes a través de la fabricación, reparación y comercialización de estibas de alta calidad, contribuyendo al cuidado del medio ambiente y al desarrollo productivo de nuestros clientes.
            </p>
          </div>
          <div className="relative bg-gradient-to-br from-[#5d4037] to-[#795548] rounded-2xl p-8 text-white overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -mr-10 -mt-10" />
            <div className="text-5xl mb-4">🔭</div>
            <h3 className="text-2xl font-bold mb-4">Visión</h3>
            <p className="text-white/90 leading-relaxed">
              Ser la empresa líder en soluciones de estibas y logística en la región Caribe colombiana para el año 2030, reconocida por su compromiso con la sostenibilidad, la innovación y la excelencia en el servicio.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ValoresSection() {
  const valores = [
    { icon: '♻️', title: 'Responsabilidad Ambiental', desc: 'Comprometidos con el medio ambiente en cada proceso productivo.' },
    { icon: '🤝', title: 'Compromiso con el Cliente', desc: 'Su satisfacción es nuestra prioridad número uno.' },
    { icon: '💡', title: 'Innovación', desc: 'Buscamos constantemente nuevas soluciones y mejoras.' },
    { icon: '🏆', title: 'Calidad', desc: 'Estándares rigurosos en cada estiba que fabricamos.' },
    { icon: '⚖️', title: 'Transparencia', desc: 'Actuamos con honestidad y claridad en todas nuestras relaciones.' },
  ]

  return (
    <section className="py-20 bg-[#f9fbe7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#2e7d32] text-sm font-semibold uppercase tracking-widest">Lo que nos define</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">Nuestros Valores</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {valores.map((v) => (
            <div
              key={v.title}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-[#dcedc8] hover:shadow-lg hover:border-[#66bb6a] hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-4xl mb-3">{v.icon}</div>
              <h4 className="font-bold text-gray-800 text-sm mb-2">{v.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiciosSection() {
  const servicios = [
    { icon: '📦', title: 'Venta de Estibas Nuevas', desc: 'Estibas nuevas de alta calidad para todos los sectores industriales.' },
    { icon: '🔄', title: 'Compra de Estibas Usadas', desc: 'Compramos tus estibas usadas para darles una nueva vida.' },
    { icon: '🔧', title: 'Reparación de Pallets', desc: 'Restauramos tus estibas dañadas con materiales de primera calidad.' },
    { icon: '🚚', title: 'Alquiler de Estibas', desc: 'Renta flexible de estibas para proyectos a corto y largo plazo.' },
    { icon: '🚛', title: 'Transporte y Distribución', desc: 'Servicio logístico completo para entrega en toda la región Caribe.' },
    { icon: '📊', title: 'Gestión de Inventarios', desc: 'Soluciones integrales para el control y gestión de tus estibas.' },
  ]

  return (
    <section id="servicios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#2e7d32] text-sm font-semibold uppercase tracking-widest">Lo que hacemos</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">Nuestros Servicios</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicios.map((s) => (
            <div
              key={s.title}
              className="group bg-white border border-[#e8f5e9] rounded-2xl p-8 shadow-sm hover:shadow-xl hover:border-[#66bb6a] hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-[#e8f5e9] group-hover:bg-[#2e7d32] flex items-center justify-center text-2xl mb-5 transition-colors duration-300">
                {s.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-[#2e7d32] transition-colors">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TiposEsatibasSection() {
  const tipos = [
    {
      icon: '🪵',
      title: 'Estiba de Madera Estándar',
      dims: '120 × 100 cm',
      desc: 'La más utilizada en la industria colombiana. Resistente y económica, ideal para almacenamiento y transporte general de mercancías.',
      tags: ['Resistente', 'Económica', 'Estándar'],
    },
    {
      icon: '🇪🇺',
      title: 'Estiba Tipo Europeo (EUR)',
      dims: '120 × 80 cm',
      desc: 'Certificada bajo norma EUR/EPAL. Perfecta para exportación y comercio internacional, con alta resistencia estructural.',
      tags: ['Certificada', 'Exportación', 'EUR/EPAL'],
    },
    {
      icon: '🔵',
      title: 'Estiba Plástica',
      dims: 'Varias dimensiones',
      desc: 'Higiénica y resistente a la humedad. Ideal para industrias alimentarias, farmacéuticas y ambientes con altas exigencias sanitarias.',
      tags: ['Higiénica', 'Lavable', 'Duradera'],
    },
    {
      icon: '⚙️',
      title: 'Estiba Personalizada',
      dims: 'A medida del cliente',
      desc: 'Diseñamos y fabricamos estibas según las necesidades específicas de tu operación logística. Consulte con nuestro equipo.',
      tags: ['A medida', 'Flexible', 'Personalizada'],
    },
  ]

  return (
    <section id="estibas" className="py-20 bg-gradient-to-b from-[#f1f8e9] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#2e7d32] text-sm font-semibold uppercase tracking-widest">Nuestro catálogo</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">Tipos de Estibas</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tipos.map((t) => (
            <div
              key={t.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#dcedc8] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="bg-gradient-to-br from-[#2e7d32] to-[#66bb6a] p-8 flex items-center justify-center group-hover:from-[#1b5e20] group-hover:to-[#2e7d32] transition-all duration-300">
                <span className="text-5xl">{t.icon}</span>
              </div>
              <div className="p-6">
                <div className="text-xs font-mono text-[#2e7d32] bg-[#e8f5e9] rounded-full px-3 py-1 inline-block mb-3">{t.dims}</div>
                <h3 className="font-bold text-gray-800 mb-2">{t.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{t.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {t.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-[#f1f8e9] text-[#388e3c] border border-[#c8e6c9] rounded-full px-2 py-0.5">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TarifasSection() {
  const tarifas = [
    { producto: 'Estiba Nueva', precio: '$50.000', unit: 'por unidad', popular: false, icon: '📦' },
    { producto: 'Estiba Usada', precio: '$25.000', unit: 'por unidad', popular: true, icon: '♻️' },
    { producto: 'Reparación', precio: '$10.000', unit: 'por unidad', popular: false, icon: '🔧' },
    { producto: 'Alquiler Mensual', precio: '$5.000', unit: 'por unidad/mes', popular: false, icon: '🚚' },
  ]

  return (
    <section id="tarifas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#2e7d32] text-sm font-semibold uppercase tracking-widest">Transparencia total</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">Tarifas</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
          <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm">Precios en pesos colombianos (COP). Descuentos disponibles por volumen.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {tarifas.map((t) => (
            <div
              key={t.producto}
              className={`relative rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                t.popular
                  ? 'bg-gradient-to-br from-[#2e7d32] to-[#388e3c] text-white shadow-lg shadow-green-200'
                  : 'bg-white border border-[#dcedc8] shadow-sm hover:border-[#66bb6a]'
              }`}
            >
              {t.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#ff8f00] text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                  ⭐ Más Popular
                </div>
              )}
              <div className="text-4xl mb-4">{t.icon}</div>
              <h3 className={`font-bold text-lg mb-3 ${t.popular ? 'text-white' : 'text-gray-800'}`}>{t.producto}</h3>
              <div className={`text-3xl font-extrabold mb-1 ${t.popular ? 'text-white' : 'text-[#2e7d32]'}`}>{t.precio}</div>
              <div className={`text-sm mb-6 ${t.popular ? 'text-white/80' : 'text-gray-400'}`}>COP · {t.unit}</div>
              <a
                href="#contacto"
                className={`block w-full py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  t.popular
                    ? 'bg-white text-[#2e7d32] hover:bg-[#f1f8e9]'
                    : 'bg-[#e8f5e9] text-[#2e7d32] hover:bg-[#c8e6c9]'
                }`}
              >
                Cotizar ahora →
              </a>
            </div>
          ))}
        </div>
        <div className="bg-[#fff8e1] border border-[#ffe082] rounded-xl p-5 text-center text-sm text-[#6d4c00]">
          ⚠️ <strong>Nota:</strong> Precios sujetos a cambio según volumen y tipo. Contáctenos para cotizaciones personalizadas.
        </div>
      </div>
    </section>
  )
}

function ValorDiferencialSection() {
  const diferenciales = [
    { icon: '♻️', title: 'Eco-Friendly', desc: 'Reciclaje y reutilización de estibas para reducir el impacto ambiental.' },
    { icon: '🚚', title: 'Entrega Rápida', desc: 'Distribución ágil en toda Cartagena y la región Caribe.' },
    { icon: '💰', title: 'Precios Competitivos', desc: 'Las mejores tarifas del mercado sin sacrificar calidad.' },
    { icon: '📦', title: 'Personalización', desc: 'Soluciones a la medida de las necesidades de cada cliente.' },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-[#1b5e20] via-[#2e7d32] to-[#5d4037]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#a5d6a7] text-sm font-semibold uppercase tracking-widest">Por qué elegirnos</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Nuestra Propuesta de Valor</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {diferenciales.map((d) => (
            <div
              key={d.title}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:bg-white/20 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{d.icon}</div>
              <h3 className="font-bold text-white text-lg mb-3">{d.title}</h3>
              <p className="text-white/75 text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactoSection() {
  return (
    <section id="contacto" className="py-20 bg-[#f1f8e9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#2e7d32] text-sm font-semibold uppercase tracking-widest">Hablemos</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mt-2">Contáctanos</h2>
          <div className="w-16 h-1 bg-[#66bb6a] mx-auto mt-4 rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Contact info */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6">Información de Contacto</h3>
            <div className="space-y-4">
              {[
                { icon: '📍', label: 'Dirección', value: 'Cartagena-Bolívar, Colombia' },
                { icon: '📞', label: 'Teléfono', value: '+57 (xxx) xxx-xxxx' },
                { icon: '📧', label: 'Email', value: 'contacto@ecopalletlogistica.com' },
                { icon: '🕐', label: 'Horario', value: 'Lunes–Viernes: 8am – 6pm\nSábado: 8am – 1pm' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-[#c8e6c9]">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-xs text-[#2e7d32] font-semibold uppercase tracking-wide">{item.label}</div>
                    <div className="text-gray-700 text-sm whitespace-pre-line">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Social links */}
            <div className="mt-6 flex gap-4">
              {[
                { icon: '📘', label: 'Facebook', href: '#' },
                { icon: '📸', label: 'Instagram', href: '#' },
                { icon: '💬', label: 'WhatsApp', href: '#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="flex items-center gap-2 bg-white border border-[#c8e6c9] rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-[#2e7d32] hover:text-white hover:border-[#2e7d32] transition-all duration-200"
                >
                  <span>{s.icon}</span>
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#c8e6c9]">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Solicitar Cotización</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Nombre</label>
                  <input
                    type="text"
                    placeholder="Tu nombre completo"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#66bb6a] focus:ring-2 focus:ring-[#66bb6a]/20 outline-none text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Empresa</label>
                  <input
                    type="text"
                    placeholder="Nombre de tu empresa"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#66bb6a] focus:ring-2 focus:ring-[#66bb6a]/20 outline-none text-sm transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Email</label>
                <input
                  type="email"
                  placeholder="correo@empresa.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#66bb6a] focus:ring-2 focus:ring-[#66bb6a]/20 outline-none text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Servicio de interés</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#66bb6a] focus:ring-2 focus:ring-[#66bb6a]/20 outline-none text-sm transition-all bg-white text-gray-700">
                  <option value="">Selecciona un servicio</option>
                  <option>Venta de estibas nuevas</option>
                  <option>Compra de estibas usadas</option>
                  <option>Reparación de pallets</option>
                  <option>Alquiler de estibas</option>
                  <option>Transporte y distribución</option>
                  <option>Gestión de inventarios</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Mensaje</label>
                <textarea
                  rows={4}
                  placeholder="Cuéntanos sobre tu necesidad..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#66bb6a] focus:ring-2 focus:ring-[#66bb6a]/20 outline-none text-sm transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#2e7d32] hover:bg-[#1b5e20] text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm hover:shadow-md"
              >
                Enviar Solicitud 📩
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2e7d32] to-[#66bb6a] flex items-center justify-center shadow-md">
                <span className="text-white text-lg">🌿</span>
              </div>
              <div>
                <span className="font-bold text-[#66bb6a] text-lg leading-tight block">EcoPallet</span>
                <span className="text-xs text-gray-400 leading-tight block">Logística S.A.S</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed italic">"Movemos tu carga, cuidamos el planeta"</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Venta de estibas nuevas', 'Compra de estibas usadas', 'Reparación de pallets', 'Alquiler de estibas', 'Transporte y distribución'].map((s) => (
                <li key={s} className="hover:text-[#66bb6a] cursor-pointer transition-colors">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contacto</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>📍 Cartagena-Bolívar, Colombia</p>
              <p>📞 +57 (xxx) xxx-xxxx</p>
              <p>📧 contacto@ecopalletlogistica.com</p>
            </div>
            <div className="flex gap-3 mt-4">
              {['📘', '📸', '💬'].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-[#2e7d32] rounded-lg flex items-center justify-center text-base transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © 2025 EcoPallet Logística S.A.S — Todos los derechos reservados. CIIU: 5229 | 1629 — NIT: Por registrar
        </div>
      </div>
    </footer>
  )
}
