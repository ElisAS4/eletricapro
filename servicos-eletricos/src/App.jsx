import React from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { 
  Zap, 
  Shield, 
  Settings, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle,
  Star,
  Users,
  Award,
  Wrench
} from 'lucide-react';
import baixaTensaoImg from './assets/baixa-tensao.webp';
import manutencaoMediaTensaoImg from './assets/manutencao-media-tensao.webp';
import mediaTensaoImg from './assets/media-tensao.jpg';
import servicoMediaTensaoImg from './assets/servico-media-tensao.webp';

function App() {
  const services = [
    {
      title: "Instalações de Baixa Tensão",
      description: "Instalação completa de sistemas elétricos residenciais e comerciais até 1000V",
      image: baixaTensaoImg,
      features: [
        "Instalação de cabos e condutores",
        "Quadros de distribuição",
        "Tomadas e interruptores",
        "Sistemas de iluminação",
        "Adequação às normas ABNT NBR 5410"
      ]
    },
    {
      title: "Instalações de Média Tensão",
      description: "Sistemas elétricos industriais e comerciais de grande porte (1kV a 36kV)",
      image: mediaTensaoImg,
      features: [
        "Cabines primárias",
        "Painéis elétricos especializados",
        "Transformadores",
        "Sistemas de proteção",
        "Adequação às normas ABNT NBR 14039"
      ]
    },
    {
      title: "Manutenção Preventiva",
      description: "Serviços especializados de manutenção para garantir segurança e eficiência",
      image: manutencaoMediaTensaoImg,
      features: [
        "Inspeções termográficas",
        "Testes elétricos",
        "Limpeza de equipamentos",
        "Reaperto de conexões",
        "Substituição de componentes"
      ]
    },
    {
      title: "Projetos Elétricos",
      description: "Desenvolvimento de projetos elétricos completos e laudos técnicos",
      image: servicoMediaTensaoImg,
      features: [
        "Projetos elétricos prediais",
        "Projetos industriais",
        "Laudos técnicos",
        "ART e RRT",
        "Adequação às normas NR-10"
      ]
    }
  ];

  const stats = [
    { icon: Users, value: "500+", label: "Clientes Atendidos" },
    { icon: Award, value: "15+", label: "Anos de Experiência" },
    { icon: CheckCircle, value: "1000+", label: "Projetos Concluídos" },
    { icon: Star, value: "4.9", label: "Avaliação Média" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ElétricaPro</h1>
                <p className="text-sm text-gray-600">Serviços Elétricos Especializados</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#servicos" className="text-gray-700 hover:text-blue-600 transition-colors">Serviços</a>
              <a href="#sobre" className="text-gray-700 hover:text-blue-600 transition-colors">Sobre</a>
              <a href="#contato" className="text-gray-700 hover:text-blue-600 transition-colors">Contato</a>
            </nav>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Phone className="h-4 w-4 mr-2" />
              Orçamento
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Certificados NR-10 e ABNT
          </Badge>
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Serviços Elétricos de
            <span className="text-blue-600"> Baixa e Média Tensão</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Oferecemos soluções completas em instalações elétricas, manutenção preventiva e projetos especializados, 
            seguindo rigorosamente as normas de segurança e qualidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Zap className="h-5 w-5 mr-2" />
              Solicitar Orçamento
            </Button>
            <Button size="lg" variant="outline">
              <Shield className="h-5 w-5 mr-2" />
              Nossos Certificados
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Nossos Serviços</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Soluções completas em instalações elétricas com qualidade, segurança e conformidade técnica
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">
                    Saiba Mais
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-white px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">
                Experiência e Qualidade em Serviços Elétricos
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Com mais de 15 anos de experiência no mercado, a ElétricaPro é especializada em 
                instalações elétricas de baixa e média tensão, oferecendo soluções seguras e 
                eficientes para residências, comércios e indústrias.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Shield className="h-6 w-6 text-blue-600 mr-3" />
                  <span className="text-gray-700">Certificação NR-10 e normas ABNT</span>
                </div>
                <div className="flex items-center">
                  <Settings className="h-6 w-6 text-blue-600 mr-3" />
                  <span className="text-gray-700">Equipamentos de última geração</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-6 w-6 text-blue-600 mr-3" />
                  <span className="text-gray-700">Atendimento 24h para emergências</span>
                </div>
                <div className="flex items-center">
                  <Wrench className="h-6 w-6 text-blue-600 mr-3" />
                  <span className="text-gray-700">Garantia em todos os serviços</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl text-white">
              <h4 className="text-2xl font-bold mb-4">Por que escolher a ElétricaPro?</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-3 text-blue-200" />
                  Profissionais qualificados e certificados
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-3 text-blue-200" />
                  Orçamentos transparentes e competitivos
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-3 text-blue-200" />
                  Cumprimento rigoroso de prazos
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-3 text-blue-200" />
                  Suporte técnico especializado
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Entre em Contato</h3>
            <p className="text-xl text-gray-600">
              Solicite seu orçamento gratuito e tire suas dúvidas com nossos especialistas
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Telefone</h4>
              <p className="text-gray-600 mb-4">(19) 99471-6723</p>
              <Button variant="outline" className="w-full">
                Peça um orçamento direto para nossa Equipe
                https://wa.me/5519994716723
              </Button>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">E-mail</h4>
              <p className="text-gray-600 mb-4">eletricapro@gmail.com</p>
              <Button variant="outline" className="w-full">
                Enviar E-mail
              </Button>
            </Card>
            
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Localização</h4>
              <p className="text-gray-600 mb-4">Americana-SP<br />Atendemos toda a região</p>
              <Button variant="outline" className="w-full">
                
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">ElétricaPro</span>
              </div>
              <p className="text-gray-400">
                Serviços elétricos especializados com qualidade, segurança e confiabilidade.
              </p>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold mb-4">Serviços</h5>
              <ul className="space-y-2 text-gray-400">
                <li>Baixa Tensão</li>
                <li>Média Tensão</li>
                <li>Manutenção</li>
                <li>Projetos Elétricos</li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold mb-4">Empresa</h5>
              <ul className="space-y-2 text-gray-400">
                <li>Sobre Nós</li>
                <li>Certificações</li>
                <li>Equipe</li>
                </ul>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold mb-4">Contato</h5>
              <ul className="space-y-2 text-gray-400">
                <li>(19) 994716723</li>
                <li>eletricapro@gmail.com</li>
                <li>São Paulo - SP</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ElétricaPro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
