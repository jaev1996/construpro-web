import React from 'react';
import Image from 'next/image';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-3">
                    <Image
                        src="/construcolor.png"
                        alt="Construpro C.A."
                        width={300}
                        height={100}
                        className="h-16 w-auto object-contain"
                    />
                </div>

                <div className="flex gap-8 text-md font-medium text-gray-500">
                    <a className="hover:text-primary transition-colors" href="#">Términos</a>
                    <a className="hover:text-primary transition-colors" href="#">Privacidad</a>
                    <a className="hover:text-primary transition-colors" href="#">Financiamiento</a>
                </div>

                <p className="text-xs text-gray-400">
                    © {new Date().getFullYear()} Construpro C.A. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
};

export default Footer;