import React, { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'

const Success = () => {
  const location = useLocation()
  const containerRef = useRef(null)
  const textRef = useRef(null)
  const buttonRef = useRef(null)
  const iconRef = useRef(null)
  const particlesRef = useRef([])
  
  console.log("location", location)
  
  useEffect(() => {
    // Initial setup
    gsap.set(containerRef.current, { opacity: 0 })
    gsap.set(textRef.current, { scale: 0, opacity: 0 })
    gsap.set(buttonRef.current, { y: 50, opacity: 0 })
    gsap.set(iconRef.current, { scale: 0, rotate: -180 })
    
    // Main animation timeline
    const tl = gsap.timeline()
    
    tl.to(containerRef.current, {
      opacity: 1,
      duration: 0.3
    })
    .to(iconRef.current, {
      scale: 1,
      rotate: 0,
      duration: 0.6,
      ease: "back.out(1.5)"
    })
    .to(textRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)"
    }, "-=0.3")
    .to(buttonRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "bounce.out"
    }, "-=0.2")
    
    // Confetti-like particle animation
    const createParticles = () => {
      const colors = ['#22c55e', '#16a34a', '#15803d', '#4ade80', '#86efac']
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div')
        particle.className = 'absolute rounded-full'
        particle.style.width = `${Math.random() * 8 + 4}px`
        particle.style.height = particle.style.width
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
        particle.style.left = '50%'
        particle.style.top = '50%'
        particle.style.position = 'absolute'
        particle.style.pointerEvents = 'none'
        
        containerRef.current.appendChild(particle)
        
        const angle = (Math.PI * 2 * i) / 30
        const velocity = Math.random() * 300 + 100
        
        gsap.to(particle, {
          x: Math.cos(angle) * (Math.random() * 200 + 100),
          y: Math.sin(angle) * (Math.random() * 200 + 100),
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          onComplete: () => particle.remove()
        })
        
        gsap.to(particle, {
          scale: 0,
          duration: 0.8,
          delay: 0.2
        })
      }
    }
    
    // Trigger particles and bounce animation
    setTimeout(() => {
      createParticles()
      gsap.to(containerRef.current, {
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        duration: 0.3,
        yoyo: true,
        repeat: 1
      })
    }, 300)
    
    // Continuous subtle animation on the icon
    gsap.to(iconRef.current, {
      scale: 1.1,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 1
    })
    
    // Cleanup
    return () => {
      tl.kill()
    }
  }, [])
  
  return (
    <div 
      ref={containerRef}
      className='relative m-2 w-full max-w-md bg-gradient-to-br from-green-100 to-green-200 p-6 py-8 rounded-2xl mx-auto flex flex-col justify-center items-center gap-6 shadow-xl overflow-hidden'
    >
      <div 
        ref={iconRef}
        className="bg-green-500 rounded-full p-4 shadow-lg"
      >
        <svg 
          className="w-16 h-16 text-white" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2.5} 
            d="M5 13l4 4L19 7" 
          />
        </svg>
      </div>
      
      <p 
        ref={textRef}
        className='text-green-900 font-bold text-xl text-center'
      >
        {Boolean(location?.state?.text) ? location?.state?.text : "Payment"} <span className="text-green-700">Successfully!</span>
      </p>
      
      <Link 
        ref={buttonRef}
        to="/" 
        className="relative overflow-hidden border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-all px-8 py-2 rounded-full font-semibold shadow-md"
      >
        <span className="relative z-10">Go To Home</span>
        <div className="absolute inset-0 bg-green-600 transform scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100"></div>
      </Link>
    </div>
  )
}

export default Success