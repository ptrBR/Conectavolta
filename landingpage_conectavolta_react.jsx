export default function ConectaVoltaLanding() {
  const categories = [
    'Eletricista',
    'Encanador',
    'Designer',
    'Pintor',
    'Faxina',
    'TI',
  ];

  const professionals = [
    {
      name: 'Carlos Henrique',
      service: 'Eletricista',
      rating: '4.9',
      location: 'Vila Santa Cecília',
    },
    {
      name: 'Mariana Souza',
      service: 'Designer',
      rating: '5.0',
      location: 'Aterrado',
    },
    {
      name: 'João Pedro',
      service: 'Encanador',
      rating: '4.8',
      location: 'Retiro',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b bg-white sticky top-0 z-50">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">ConectaVolta</h1>
          <p className="text-sm text-gray-500">Conectando profissionais e clientes</p>
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#servicos" className="hover:text-blue-700 transition">Serviços</a>
          <a href="#profissionais" className="hover:text-blue-700 transition">Profissionais</a>
          <a href="#sobre" className="hover:text-blue-700 transition">Sobre</a>
        </nav>

        <button className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-xl shadow-md transition">
          Entrar
        </button>
      </header>

      {/* Hero */}
      <section className="px-8 py-20 lg:px-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              Plataforma regional de serviços
            </span>

            <h2 className="text-5xl font-bold leading-tight mt-6">
              Encontre profissionais confiáveis perto de você.
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              O ConectaVolta conecta clientes aos melhores prestadores de serviço da região de Volta Redonda, com avaliações, portfólio e contato rápido.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-4 rounded-2xl text-lg shadow-lg transition">
                Buscar Serviços
              </button>

              <button className="border border-gray-300 hover:border-blue-700 hover:text-blue-700 px-7 py-4 rounded-2xl text-lg transition">
                Quero Trabalhar
              </button>
            </div>

            <div className="mt-10 flex gap-8">
              <div>
                <h3 className="text-3xl font-bold">+2 mil</h3>
                <p className="text-gray-500">Prestadores cadastrados</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">4.9⭐</h3>
                <p className="text-gray-500">Avaliação média</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 border">
            <div className="bg-gray-100 rounded-2xl p-4 mb-6">
              <input
                type="text"
                placeholder="Qual serviço você procura?"
                className="w-full bg-transparent outline-none text-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {categories.map((category) => (
                <div
                  key={category}
                  className="bg-blue-50 hover:bg-blue-100 transition rounded-2xl p-5 cursor-pointer"
                >
                  <h4 className="font-semibold text-lg">{category}</h4>
                  <p className="text-sm text-gray-500 mt-1">Profissionais disponíveis</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professionals */}
      <section id="profissionais" className="px-8 lg:px-20 py-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold">Profissionais em destaque</h2>
            <p className="text-gray-600 mt-3">
              Prestadores verificados da região com avaliações reais.
            </p>
          </div>

          <button className="hidden md:block border px-5 py-3 rounded-xl hover:border-blue-700 hover:text-blue-700 transition">
            Ver todos
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {professionals.map((professional) => (
            <div
              key={professional.name}
              className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-xl transition"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700">
                  {professional.name.charAt(0)}
                </div>

                <div>
                  <h3 className="font-bold text-xl">{professional.name}</h3>
                  <p className="text-gray-500">{professional.service}</p>
                </div>
              </div>

              <div className="mt-6 space-y-2 text-gray-600">
                <p>⭐ Avaliação: {professional.rating}</p>
                <p>📍 {professional.location}</p>
                <p>✔ Profissional verificado</p>
              </div>

              <div className="flex gap-3 mt-8">
                <button className="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl transition">
                  Ver Perfil
                </button>

                <button className="flex-1 border hover:border-green-600 hover:text-green-600 py-3 rounded-xl transition">
                  Contato
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="sobre" className="bg-gray-50 px-8 lg:px-20 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold">
            Por que usar o ConectaVolta?
          </h2>

          <p className="text-gray-600 mt-5 text-lg">
            Uma plataforma criada para fortalecer a economia local e facilitar a contratação de serviços na sua região.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          <div className="bg-white p-8 rounded-3xl shadow-sm border">
            <div className="text-4xl mb-5">📍</div>
            <h3 className="font-bold text-xl">Profissionais Próximos</h3>
            <p className="text-gray-600 mt-3">
              Encontre prestadores disponíveis no seu bairro.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border">
            <div className="text-4xl mb-5">⭐</div>
            <h3 className="font-bold text-xl">Avaliações Reais</h3>
            <p className="text-gray-600 mt-3">
              Escolha profissionais com base em experiências reais.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border">
            <div className="text-4xl mb-5">📸</div>
            <h3 className="font-bold text-xl">Portfólio Visual</h3>
            <p className="text-gray-600 mt-3">
              Veja fotos e trabalhos anteriores antes de contratar.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border">
            <div className="text-4xl mb-5">⚡</div>
            <h3 className="font-bold text-xl">Resposta Rápida</h3>
            <p className="text-gray-600 mt-3">
              Receba orçamentos em poucos minutos.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 lg:px-20 py-24">
        <div className="bg-blue-700 rounded-[40px] text-white p-12 lg:p-20 text-center shadow-2xl">
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            Faça parte da maior rede de serviços da região.
          </h2>

          <p className="text-blue-100 text-lg mt-6 max-w-2xl mx-auto">
            Cadastre-se gratuitamente e conecte-se com clientes ou profissionais de confiança em Volta Redonda.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">
            <button className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-4 rounded-2xl text-lg font-semibold transition">
              Criar Conta
            </button>

            <button className="border border-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-2xl text-lg font-semibold transition">
              Explorar Serviços
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 px-8 lg:px-20 text-gray-500 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h3 className="font-bold text-xl text-blue-700">ConectaVolta</h3>
          <p className="mt-2">Conectando serviços e oportunidades locais.</p>
        </div>

        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-blue-700">Termos</a>
          <a href="#" className="hover:text-blue-700">Privacidade</a>
          <a href="#" className="hover:text-blue-700">Contato</a>
        </div>
      </footer>
    </div>
  );
}
