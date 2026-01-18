import React from 'react';
import Image from 'next/image';
import { Ruler, HardHat, ClipboardCheck, Linkedin, Twitter, Mail } from 'lucide-react';

const Team = () => {
    const experts = [
        {
            name: "Carlos Méndez",
            role: "Arquitecto Líder",
            icon: <Ruler className="w-6 h-6" />,
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Elena Rodríguez",
            role: "Ingeniero Civil",
            icon: <HardHat className="w-6 h-6" />,
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Luis Herrera",
            role: "Project Manager",
            icon: <ClipboardCheck className="w-6 h-6" />,
            image: "https://images.unsplash.com/photo-1639747280804-dd2d6b3d88ac?q=80&w=800&auto=format&fit=crop"
        }
    ];

    return (
        <section id="equipo" className="bg-gray-50 py-24 md:py-32 border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 md:mb-20">
                    <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-3 block">Nuestro Equipo</span>
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-gray-900">
                        Mentes Maestras detrás <br className="hidden md:block" /> de la Estructura
                    </h2>
                    <p className="text-gray-500 max-w-xl mx-auto text-lg">
                        Un colectivo multidisciplinario de expertos dedicados a la excelencia técnica y estética.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {experts.map((member, index) => (
                        <div key={index} className="group flex flex-col items-center">
                            {/* Card de Imagen con Overlay */}
                            <div className="relative w-full aspect-3/4 rounded-2xl overflow-hidden mb-6 shadow-xl bg-gray-200">
                                <Image
                                    alt={member.name}
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                                    src={member.image}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />

                                {/* Overlay Gradiente que aparece en hover */}
                                <div className="absolute inset-x-0 bottom-0 top-1/3 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <div className="flex justify-center gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                                        <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white hover:text-primary transition-colors">
                                            <Linkedin className="w-5 h-5" />
                                        </button>
                                        <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white hover:text-primary transition-colors">
                                            <Twitter className="w-5 h-5" />
                                        </button>
                                        <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white hover:text-primary transition-colors">
                                            <Mail className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Información del Miembro */}
                            <div className="text-center relative">
                                <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-white shadow-lg p-3 rounded-xl text-primary transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-75 pointer-events-none">
                                    {member.icon}
                                </div>

                                <h4 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                                    {member.name}
                                </h4>
                                <p className="text-gray-500 font-medium text-sm tracking-wide uppercase">
                                    {member.role}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;