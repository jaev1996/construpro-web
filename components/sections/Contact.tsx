import React from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contacto" className="max-w-7xl mx-auto px-6 py-32">
            <div className="flex flex-col lg:flex-row gap-20">
                <div className="lg:w-1/3">
                    <span className="text-primary font-bold tracking-[0.2em] text-xs uppercase mb-3 block">Contacto</span>
                    <h2 className="text-4xl lg:text-5xl font-extrabold mb-8 leading-tight">Construyamos tu Visión.</h2>
                    <p className="text-gray-500 mb-10 text-lg leading-relaxed">
                        ¿Listo para iniciar tu próximo hito arquitectónico? Envíanos un mensaje y nuestros expertos te contactarán en menos de 24 horas.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-primary shadow-sm">
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Teléfono</p>
                                <p className="font-bold">+58 (412) 000-0000</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-primary shadow-sm">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Email</p>
                                <p className="font-bold">contacto@construpro.ca</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-2/3 bg-white p-8 md:p-12 rounded-2xl shadow-2xl border border-gray-100">
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Nombre Completo</label>
                            <input
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-medium placeholder:text-gray-400"
                                placeholder="Ej. Juan Pérez"
                                type="text"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Correo Electrónico</label>
                            <input
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-medium placeholder:text-gray-400"
                                placeholder="juan@ejemplo.com"
                                type="email"
                            />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Servicio de Interés</label>
                            <div className="relative">
                                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-medium appearance-none">
                                    <option className="bg-white">Plan Closet (Financiamiento)</option>
                                    <option className="bg-white">Renders Arquitectónicos</option>
                                    <option className="bg-white">Remodelación de Interiores</option>
                                    <option className="bg-white">Construcción Civil</option>
                                </select>
                                <div className="absolute top-1/2 right-4 -translate-y-1/2 pointer-events-none text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                </div>
                            </div>
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-1">Detalles del Proyecto</label>
                            <textarea
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none font-medium placeholder:text-gray-400 resize-none"
                                placeholder="Cuéntanos un poco sobre tu idea..."
                                rows={4}
                            ></textarea>
                        </div>
                        <div className="md:col-span-2 pt-4">
                            <button className="w-full md:w-auto bg-primary text-white px-12 py-5 rounded-xl text-xs font-black tracking-[0.2em] uppercase hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                                Enviar Solicitud
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;