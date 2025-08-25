import { useState } from "react";
import { Building, Rocket, Shield, Plane, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ProjectsSection = () => {
const projects = [
  {
    icon: Plane,
    client: "Boeing",
    project: "Lightweight Structural Components for Avionics",
    description: "Boeing | Structural Optimization for Avionics Assemblies",
    fullDetails: {
      problem: "Boeing needed significant weight reduction in avionics enclosures to improve overall fuel efficiency while adhering to AS9100 and FAA certification standards. Tight project timelines and integration with avionics electronics made the task complex.",
      solution: "Teamup Tech created optimized aluminum structures using CATIA V5 for modeling, followed by structural and thermal validation with ANSYS. Performed FEA for static/dynamic loads and fatigue life, ensuring designs withstand operational stress.",
      impact: "Reduced weight without compromising strength, resulting in improved fuel efficiency and faster compliance certification. Enhanced manufacturability and simplified assembly for avionics integration.",
      tools: "CATIA V5, ANSYS Mechanical, HyperMesh, GD&T, AS9100 standards."
    }
  },
  {
    icon: Rocket,
    client: "NASA-JPL",
    project: "Thermal Management for Space Instruments",
    description: "NASA-JPL | Thermal Control Design for Spaceborne Instruments",
    fullDetails: {
      problem: "NASA-JPL needed thermal management solutions for high-precision instruments in interplanetary missions, where temperatures fluctuate from extreme heat to deep cold. The system had to work without active heating in critical phases.",
      solution: "Engineered passive thermal solutions using heat pipes and radiators. Performed thermal modeling and CFD simulations to ensure stability during full mission duration. Integrated designs validated through ANSYS and Siemens NX simulations.",
      impact: "Maintained operational stability of sensitive instruments under extreme conditions, enabling mission success and consistent data acquisition throughout mission phases.",
      tools: "Siemens NX, ANSYS Thermal, CFD solvers, MATLAB."
    }
  },
  {
    icon: Shield,
    client: "Collins Aerospace",
    project: "Vibration-Resistant Housing for Defense Avionics",
    description: "Collins Aerospace | Ruggedized Avionics Housing for Harsh Defense Environments",
    fullDetails: {
      problem: "Collins Aerospace required enclosures that could withstand severe vibration, shock, and temperature extremes during military operations while protecting sensitive avionics hardware.",
      solution: "Conducted modal and harmonic response analysis using HyperMesh and NASTRAN. Redesigned housing structures with reinforced mounting and damping features, validated through dynamic load simulations.",
      impact: "Delivered enclosures that passed all defense-grade vibration standards, improving reliability, reducing in-field failures, and extending lifecycle of avionics systems.",
      tools: "SolidWorks, HyperMesh, NASTRAN, DO-160 compliance."
    }
  },
  {
    icon: RefreshCcw,
    client: "Lockheed Martin",
    project: "Composite Structures for Next-Gen Aircraft",
    description: "Lockheed Martin | Composite Integration for Lightweight Aerospace Structures",
    fullDetails: {
      problem: "Lockheed Martin aimed to integrate composite materials in critical components for next-generation aircraft to achieve weight reduction goals while meeting stringent aerospace safety standards.",
      solution: "Designed and simulated composite layups using CATIA V5 and ANSYS Composite PrepPost. Optimized material placement for strength and stiffness under operational loads. Conducted fatigue and thermal stress simulations for long-term performance.",
      impact: "Achieved significant weight savings while maintaining compliance with FAA and military standards. Improved fuel efficiency and reduced operational costs without compromising safety.",
      tools: "CATIA V5, ANSYS Composite PrepPost, Python automation scripts, GD&T, AS9100."
    }
  }
];


  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Case Studies & <span className="gradient-text">Outcomes Delivered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="aerospace-card p-8 hover-lift slide-up">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{project.client}</h3>
                      <h4 className="text-lg font-semibold mb-3">{project.project}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Read Full Case Study
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-bold gradient-text">
                              {project.client} - {project.project}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 mt-6">
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.problem}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.solution}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Impact</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.impact}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Tools & Technologies</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.tools}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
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

export default ProjectsSection;