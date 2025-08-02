'use client'

import React, { useEffect } from 'react'

const Hero: React.FC = () => {
    
    useEffect(() => {
        const elements = document.querySelectorAll('.fade-in-up')
        elements.forEach(el => {
            const element = el as HTMLElement
            element.style.opacity = '0'
            element.style.transform = 'translateY(30px)'
            element.style.transition = 'all 0.8s ease-out'
        })

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target as HTMLElement
                    el.style.opacity = '1'
                    el.style.transform = 'translateY(0)'
                }
            })
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })

        elements.forEach(el => observer.observe(el))
    }, [])


    return (
        <section id="inicio" className="hero">
            <div className="hero-content fade-in-up">
                <svg className="hero-logo" viewBox="0 0 140 100" xmlns="http://www.w3.org/2000/svg">
                    {/* Gradientes e elementos SVG */}
                </svg>
                <h1>Fricode</h1>
                <p className="hero-subtitle">Expandindo horizontes através da tecnologia</p>
                <a href="#contato" className="cta-button">Vamos Conversar</a>
            </div>
        </section>
    )
}

export default Hero