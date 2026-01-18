import React from 'react';
import Image from 'next/image';

const Navbar = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <Image
                        src="/construcolor.png"
                        alt="Construpro Logo"
                        width={300}
                        height={100}
                        className="h-14 w-auto object-contain"
                        priority
                    />
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    <a className="text-md font-semibold hover:text-primary transition-colors" href="#">Servicios</a>
                    <a className="text-md font-semibold hover:text-primary transition-colors" href="#">Proyectos</a>
                    <a className="text-md font-semibold text-primary" href="#">Plan Closet</a>
                    <a className="text-md font-semibold hover:text-primary transition-colors" href="#">Contacto</a>
                </nav>

                {/* CTA */}
                <div className="flex items-center gap-4">
                    <button className="bg-primary text-white text-xs font-bold uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-primary/90 transition-all shadow-md">
                        Presupuesto
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;