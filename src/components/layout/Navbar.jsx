import React, { useState, useEffect } from 'react'
// 1. Added 'Menu' to imports
import { Code, X, Menu } from 'lucide-react' 
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'
import { useScrollSpy, scrollToSection } from '../../hooks/useScrollSpy'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const activeSection = useScrollSpy(NAV_LINKS.map(link => link.id));

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (sectionId) => {
        scrollToSection(sectionId);
        setIsMenuOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 w-full py-4 transition-all duration-300 ${
                isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
            }`}
            style={{ transform: 'translate3d(0,0,0)' }}>
            
            <div className='max-w-[1320px] mx-auto px-5'>
                <div className='flex items-center justify-between'>
                    {/* Logo */}
                    <div className="flex items-center gap-4">
                        <Code className='w-6 h-6 text-primary' />
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className='text-xl font-bold text-white'
                            aria-label='home'>
                            {PERSONAL_INFO.name.split(' ')[0]}
                        </button>
                    </div>

                    {/* Desktop Navigation */}
                    <ul className='hidden md:flex items-center gap-7'>
                        {NAV_LINKS.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => handleNavClick(link.id)}
                                    className={`text-base font-medium transition-all duration-300 ${
                                        activeSection === link.id ? 'text-white' : 'text-white/70 hover:text-white'
                                    }`}>
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* CTA Button */}
                    <div className='hidden md:flex items-center gap-2'>
                        <button
                            onClick={() => handleNavClick('contact')}
                            className='px-7 py-3.5 bg-white text-[#212121] font-medium text-base rounded-[17px] border border-white hover:bg-white/90 transition-all duration-300'>
                            Hire Me
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className='md:hidden p-2 text-white hover:text-white/80 transition-colors'
                        aria-label='menu'
                        aria-expanded={isMenuOpen}>
                        {isMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <div
                className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden bg-black/95 ${
                    isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                }`}>
                <div className='px-5 py-6 flex flex-col gap-4'>
                    {/* 2. Added return and 3. Added active styling */}
                    {NAV_LINKS.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                                activeSection === link.id ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/5'
                            }`}>
                            {link.label}
                        </button>
                    ))}
                    <button
                        onClick={() => handleNavClick('contact')}
                        className='w-full px-7 py-3.5 bg-white text-[#212121] font-medium text-base rounded-[17px] border border-white hover:bg-white/90 transition-all duration-300 mt-2'>
                        Hire Me
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar