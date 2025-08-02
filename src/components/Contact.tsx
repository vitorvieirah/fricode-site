'use client'

import React from 'react'

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert('Obrigado! Entraremos em contato em breve.')
  }

  return (
    <section id="contato" className="contact">
      <div className="container">
        <h2 className="section-title">Vamos Trabalhar Juntos</h2>
        <form className="contact-form fade-in-up" onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="text" placeholder="Seu Nome" required />
            <input type="email" placeholder="Seu Email" required />
          </div>
          <input type="text" placeholder="Empresa" />
          <textarea placeholder="Conte-nos sobre seu projeto..." required></textarea>
          <button type="submit" className="cta-button">Enviar Mensagem</button>
        </form>
      </div>
    </section>
  )
}

export default Contact