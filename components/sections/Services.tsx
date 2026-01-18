import React from 'react';

const Services = () => {
    const services = [
        {
            title: "Carpintería",
            desc: "Mobiliario a medida y acabados en madera de alta gama diseñados para tu espacio.",
            img: "https://images.unsplash.com/photo-1626081062126-d3b192c1fcb0?q=80&w=2069&auto=format&fit=crop"
        },
        {
            title: "Renders Arquitectónicos",
            desc: "Visualizaciones 3D fotorrealistas que dan vida a tus proyectos antes de construirlos.",
            img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
        },
        {
            title: "Remodelaciones",
            desc: "Transformaciones estructurales y estéticas que redefinen el valor de tu propiedad.",
            img: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=2070&auto=format&fit=crop"
        }
    ];

    return (
        <section id="servicios" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div className="max-w-2xl">
                    <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-3 block">Nuestra Experiencia</span>
                    <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">Servicios Elevados de <br className="hidden md:block" /> Arquitectura y Construcción</h2>
                </div>
                <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
                    Combinamos maestría técnica con visión estética para transformar conceptos en realidades estructurales.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div key={index} className="group relative aspect-4/5 overflow-hidden rounded-xl bg-gray-100 shadow-xl transition-all duration-500 hover:-translate-y-2">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${service.img})` }}></div>
                        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-lg border-l-4 border-l-primary transform translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-500 shadow-lg">
                            <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                            <p className="text-xs text-gray-700 mb-4 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 leading-relaxed font-medium">{service.desc}</p>
                            <span className="text-primary font-bold text-xs uppercase tracking-wider cursor-pointer hover:underline">Explorar Servicio</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;