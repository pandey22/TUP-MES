import { Users, Settings, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What <span className="gradient-text">We Do</span>
            </h2>
          </div>

         <div className="grid md:grid-cols-2 gap-8">
{/* On-Demand Mechanical Engineers */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Users className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">On-Demand Mechanical Engineers</h3>
  </div>

  <div className="bg-muted p-6 rounded-lg mb-4">
    <p className="text-foreground leading-relaxed ">
      Augment your team with skilled engineers ready for high-stakes aerospace projects.
    </p>
  </div>
  <br /><br /><br />

  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">CAD modeling and 3D design for aerospace subsystems</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Tolerance stack-up analysis and GD&amp;T compliance</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Structural design for critical load-bearing components</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Rapid design iterations for prototypes and production parts</span>
    </div>
  </div>
</div>

{/* End-to-End Mechanical Design Services */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Settings className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">End-to-End Mechanical Design Services</h3>
  </div>

  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Comprehensive solutions covering every stage of mechanical design.
    </p>
  </div>
  <br /><br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Concept-to-detail design of complex aerospace assemblies</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Structural, thermal, and fatigue analysis using advanced FEA tools</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Integration of composite and metallic components for weight optimization</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Full documentation support for certification and compliance</span>
    </div>
  </div>
</div>
</div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;