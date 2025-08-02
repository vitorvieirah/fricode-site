'use client'

import React from 'react'

const services = [
  { icon: '💻', title: 'Landing Pages', description: 'Desenvolvemos páginas de alta conversão, rápidas, responsivas e com foco em performance e design moderno.' },
  { icon: '⚙️', title: 'Automações', description: 'Criamos soluções que automatizam tarefas repetitivas e processos, otimizando tempo e reduzindo erros.' },
  { icon: '🔌', title: 'Integração de APIs', description: 'Conectamos sistemas com APIs robustas, seguras e escaláveis para potencializar suas soluções digitais.' },
  { icon: '🌐', title: 'Aplicacões Web', description: 'Desenvolvemos sistemas completos e personalizados, com tecnologia de ponta e foco na experiência do usuário.' },
  { icon: '🧩', title: 'Soluções Personalizadas', description: 'Criamos soluções sob medida que atendem às suas necessidades reais.' },
]

const Services: React.FC = () => (
  <section id="servicos" className="services">
    <div className="container">
      <h2 className="section-title">Nossos Serviços</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card fade-in-up">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Services
