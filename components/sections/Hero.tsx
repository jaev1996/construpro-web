import React from 'react';
import Image from 'next/image';
import { BadgeCheck, Banknote } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-24 overflow-hidden">
            {/* Imagen de Fondo con Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/20 to-transparent z-10"></div>
                <Image
                    alt="Closet de Lujo Construpro"
                    className="object-cover"
                    src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=2070&auto=format&fit=crop"
                    fill
                    priority
                    sizes="100vw"
                />
            </div>

            <div className="relative z-20 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-6 text-white">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-md w-fit">
                        <BadgeCheck className="w-4 h-4" />
                        <span className="text-[10px] font-bold tracking-widest uppercase">Diseño Arquitectónico Premium</span>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
                        Creamos Espacios.<br />
                        <span className="text-primary bg-white px-2">Financiamos</span> tu Visión.
                    </h2>

                    <p className="text-lg text-gray-300 max-w-lg font-light leading-relaxed">
                        Vive la experiencia del lujo con nuestro exclusivo Plan Closet. Transforma tu hogar hoy mismo con asesoría profesional y pagos flexibles.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <button className="bg-primary text-white font-bold px-8 py-4 rounded-xl shadow-2xl shadow-primary/20 hover:-translate-y-1 transition-transform">
                            Empezar Diseño
                        </button>
                        <button className="bg-white/10 backdrop-blur-lg border border-white/30 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-all">
                            Ver Portafolio
                        </button>
                    </div>
                </div>

                {/* Badge Flotante 50/50 */}
                {/* Badge Flotante 50/50 - Responsive Redesign */}
                <div className="flex justify-center lg:justify-end w-full">
                    <div className="relative group w-full max-w-md lg:max-w-xs">
                        <div className="absolute -inset-1 bg-linear-to-r from-primary to-primary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

                        <div className="relative bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden">
                            {/* Mobile/Tablet View (Horizontal) -> Desktop View (Vertical) */}
                            <div className="flex flex-row lg:flex-col items-center p-6 gap-6 lg:p-8">

                                {/* Header Part */}
                                <div className="flex flex-col lg:items-center text-left lg:text-center gap-2 flex-1 lg:flex-none">
                                    <div className="flex items-center gap-4 lg:flex-col lg:gap-4">
                                        <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
                                            <Banknote className="w-6 h-6 lg:w-8 lg:h-8" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 lg:hidden mb-1">Oferta Exclusiva</p>
                                            <h3 className="text-2xl lg:text-3xl font-black text-primary leading-none">Plan 50/50</h3>
                                            <p className="text-xs font-bold uppercase tracking-tighter text-gray-500 hidden lg:block mt-1">Oferta Exclusiva</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Divider: Vertical on mobile, Horizontal on Desktop */}
                                <div className="w-px h-16 bg-gray-100 lg:w-full lg:h-px lg:bg-gray-100"></div>

                                {/* Content Part */}
                                <div className="flex flex-col items-end lg:items-center text-right lg:text-center gap-1 lg:gap-2 flex-1 lg:flex-none">
                                    <p className="text-lg lg:text-2xl font-bold leading-tight text-gray-800">50% Inicial</p>
                                    <div className="hidden lg:block">
                                        <span className="text-primary font-black text-xl">+</span>
                                    </div>
                                    <p className="text-lg lg:text-2xl font-bold leading-tight text-gray-800">6 Cuotas</p>
                                    <div className="mt-1 lg:mt-2 px-2 py-1 bg-gray-50 rounded-lg border border-gray-100">
                                        <p className="text-[10px] text-gray-400 uppercase leading-none font-bold">Sin Intereses</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;