'use client'

import React from 'react'

const Header: React.FC = () => {
  return (
    <header>
      <nav className="container">
        <div className="logo-container">
          <svg className="logo-svg" viewBox="0 0 140 100" xmlns="http://www.w3.org/2000/svg">
            {/* Gradients e SVG aqui... */}
          </svg>
          <span className="logo-text">Fricode</span>
        </div>
        <ul className="nav-links">
          <li><a href="#inicio">Início</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
        <button className="mobile-menu">☰</button>
      </nav>
    </header>
  )
}

export default Header
