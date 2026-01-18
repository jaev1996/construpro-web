'use client';
import React, { useState } from 'react';
import { Calculator, Ruler } from 'lucide-react';

const PlanClosetCalculator = () => {
    const [metros, setMetros] = useState(4.5);
    const PRECIO_POR_METRO = 850; // Ejemplo de precio base

    const totalEstimado = metros * PRECIO_POR_METRO;
    const pagoInicial = totalEstimado * 0.5;
    const montoCuota = pagoInicial / 6;

    return (
        <section className="py-24 bg-gray-50 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Calculadora Plan Closet</h2>
                        <p className="text-gray-500">Estima tu inversión y tus cuotas quincenales al instante.</p>
                    </div>
                    <div className="flex items-center gap-2 text-primary font-bold">
                        <Calculator />
                        <span>Precios Transparentes</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Controles de la Calculadora */}
                    <div className="lg:col-span-2 space-y-8 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">

                        {/* Slider de Metros */}
                        <div className="flex flex-col gap-6">
                            <div className="flex justify-between items-center">
                                <label className="text-lg font-bold flex items-center gap-2">
                                    <Ruler className="text-primary" />
                                    Metros Lineales Totales
                                </label>
                                <span className="bg-primary/10 text-primary px-3 py-1 rounded font-bold">{metros}m</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="15"
                                step="0.5"
                                value={metros}
                                onChange={(e) => setMetros(parseFloat(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                            <div className="flex justify-between text-xs text-gray-400 font-medium">
                                <span>1m</span>
                                <span>15m</span>
                            </div>
                        </div>

                        {/* Acabados */}
                        <div className="flex flex-col gap-4">
                            <label className="text-lg font-bold">Acabado del Material</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button className="p-4 border-2 border-primary bg-primary/5 rounded-xl text-left transition-all">
                                    <p className="font-bold text-primary">Lujo Estándar</p>
                                    <p className="text-xs text-primary/70">Melamina de alta gama y cierre suave</p>
                                </button>
                                <button className="p-4 border-2 border-gray-200 rounded-xl text-left hover:border-primary transition-all">
                                    <p className="font-bold">Elite Arquitectónico</p>
                                    <p className="text-xs text-gray-500">Acentos en madera sólida y LED integrado</p>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tarjeta de Resultados */}
                    <div className="bg-primary text-white p-8 rounded-2xl flex flex-col justify-between shadow-2xl shadow-primary/30">
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold">Desglose de Pago</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between text-white/70">
                                    <span>Total Estimado</span>
                                    <span className="font-bold text-white">${totalEstimado.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-white/70">
                                    <span>50% Pago Inicial</span>
                                    <span className="font-bold text-white">${pagoInicial.toLocaleString()}</span>
                                </div>
                                <div className="h-px bg-white/20"></div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm text-white/70">6 Cuotas Quincenales de:</span>
                                    <span className="text-4xl font-black">${montoCuota.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 space-y-4">
                            <button className="w-full bg-white text-primary font-black py-4 rounded-xl hover:bg-gray-100 transition-colors uppercase tracking-widest text-sm">
                                Solicitar Financiamiento
                            </button>
                            <p className="text-[10px] text-center text-white/50 leading-tight">
                                *Cita sujeta a inspección técnica en sitio. Sin comisiones ocultas. 0% de interés en pagos puntuales.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PlanClosetCalculator;