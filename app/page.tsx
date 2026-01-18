import Hero from '@/components/sections/Hero';
import PlanClosetCalculator from '@/components/sections/PlanClosetCalculator';
import Services from '@/components/sections/Services';
import Team from '@/components/sections/Team';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="relative">
      <Hero />

      {/* Espaciador opcional o más secciones aquí */}
      <PlanClosetCalculator />

      {/* Aquí es donde luego agregaremos Secciones de Equipo y Servicios */}
      <Services />
      <Team />
      <Contact />
    </main>
  );
}