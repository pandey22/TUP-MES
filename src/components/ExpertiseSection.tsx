import { Plane, Cpu, Rocket, Navigation, Shield, Zap, Server, Radar, Antenna, Waves, Network, CheckCircle, Activity, Dice1, Box, Thermometer, Layers } from "lucide-react";

const ExpertiseSection = () => {
const expertiseAreas = [
  {
    icon: Layers,
    title: "Structural Design & Analysis",
    description: "Optimized load-bearing components for aircraft and spacecraft."
  },
  {
    icon: Thermometer,
    title: "Thermal Management Solutions",
    description: "Heat dissipation and thermal modeling for mission-critical parts."
  },
  {
    icon: Box,
    title: "Precision CAD Modeling",
    description: "Complex assemblies using CATIA, NX, and SolidWorks."
  },
  {
    icon: Activity,
    title: "Vibration & Fatigue Analysis",
    description: "Simulation for aerospace-grade durability."
  },
  {
    icon: CheckCircle,
    title: "Compliance & Certification",
    description: "Designs aligned with AS9100, FAA, and NASA standards."
  }
];



  return (
    <section id="expertise" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Areas of Our <span className="gradient-text">Expertise</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {expertiseAreas.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-6 aerospace-card hover-lift slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{area.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{area.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;