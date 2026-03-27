import { useState, useEffect } from 'react'
import './Navbar.css'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40)
            // Close menu on scroll
            if (menuOpen) setMenuOpen(false)
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [menuOpen])

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuOpen && !e.target.closest('.navbar')) {
                setMenuOpen(false)
            }
        }
        document.addEventListener('click', handleClickOutside)
        return () => document.removeEventListener('click', handleClickOutside)
    }, [menuOpen])

    // Prevent body scroll when menu open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [menuOpen])

    const handleNavClick = () => setMenuOpen(false)

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
            <div className="container nav-container">
                <a href="#" className="nav-logo">VJ<span>.</span></a>

                {/* Desktop nav */}
                <ul className="nav-links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                <div className="nav-cta">
                    <a href="#contact" className="btn btn-primary">Hire Me</a>
                </div>

                {/* Hamburger */}
                <button
                    className={`hamburger ${menuOpen ? 'active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile Drawer */}
            <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                <ul className="mobile-links">
                    <li><a href="#about" onClick={handleNavClick}>About</a></li>
                    <li><a href="#skills" onClick={handleNavClick}>Skills</a></li>
                    <li><a href="#projects" onClick={handleNavClick}>Projects</a></li>
                    <li><a href="#services" onClick={handleNavClick}>Services</a></li>
                    <li><a href="#contact" onClick={handleNavClick}>Contact</a></li>
                </ul>
                <a href="#contact" className="btn btn-primary mobile-cta" onClick={handleNavClick}>
                    Hire Me →
                </a>
            </div>

            {/* Backdrop */}
            {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}
        </nav>
    )
}

export default Navbar
