import { 
  Pencil, 
  Box, 
  Scan, 
  Activity, 
  RefreshCw,  
  Factory, 
  Car, 
  Smartphone, 
  Settings, 
  Droplet, 
  Pill,
  Layers,
  Target,
  Zap,
  Award
} from 'lucide-react';

import GuidePageTemplate, { type GuideSection } from '@/components/pages/GuidePageTemplate';

const CADServicesContent = () => {
  const coreServices = [
    {
      icon: Box,
      title: '3D CAD Modeling',
      description: 'We offer detailed 3D CAD modeling services using platforms like AutoCAD, SolidWorks, Creo, and Autodesk Inventor. Our models are designed for manufacturability, ensuring every aspect is production-ready.',
      features: ['AutoCAD', 'SolidWorks', 'Creo', 'Autodesk Inventor']
    },
    {
      icon: Pencil,
      title: '2D Drafting and Detailing',
      description: 'Our precise 2D drafting services deliver detailed engineering drawings, including layouts, schematics, and assembly instructions, to meet stringent industry standards.',
      features: ['Engineering drawings', 'Layouts', 'Schematics', 'Assembly instructions']
    },
    {
      icon: Layers,
      title: 'Product Design and Development',
      description: 'From concept to final product, we assist clients in the complete product design cycle, offering expertise in parametric design, surfacing, sheet metal, and plastics engineering.',
      features: ['Parametric design', 'Surfacing', 'Sheet metal', 'Plastics engineering']
    },
    {
      icon: Scan,
      title: 'Reverse Engineering',
      description: 'We specialize in reverse engineering services, helping clients re-create detailed 3D models from physical parts using advanced scanning and modeling tools.',
      features: ['3D scanning', 'Physical to digital', 'Model recreation', 'Advanced tools']
    },
    {
      icon: Activity,
      title: 'Finite Element Analysis (FEA) & Simulation',
      description: 'Our team conducts FEA and simulation services to analyze structural integrity, thermal performance, and optimize design functionality for safety and efficiency.',
      features: ['Structural analysis', 'Thermal performance', 'Design optimization', 'Safety validation']
    },
    {
      icon: RefreshCw,
      title: 'CAD Conversion and Migration',
      description: 'We assist companies in converting legacy CAD data into modern formats, ensuring a smooth transition during upgrades or software migrations.',
      features: ['Legacy data conversion', 'Format migration', 'Software upgrades', 'Seamless transition']
    }
  ];

  const industries = [
    { icon: Factory, name: 'Manufacturing' },
    { icon: Car, name: 'Automotive' },
    { icon: Smartphone, name: 'Consumer Electronics' },
    { icon: Settings, name: 'Industrial Machinery' },
    { icon: Droplet, name: 'Oil & Gas Industry' },
    { icon: Pill, name: 'Pharmaceutical & Chemical' }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'Precision Focus',
      description: 'Every design is crafted with meticulous attention to detail and accuracy.'
    },
    {
      icon: Zap,
      title: 'Cutting-Edge Tools',
      description: 'We leverage the latest CAD technologies and industry best practices.'
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Skilled professionals with deep expertise across diverse industries.'
    },
    {
      icon: RefreshCw,
      title: 'Innovation Driven',
      description: 'Committed to continuous improvement and innovative solutions.'
    }
  ];

  const sections: GuideSection[] = [
    { kind: 'tiles', title: 'Industries We Serve', subtitle: 'Delivering CAD excellence across diverse sectors', items: industries.map((i) => ({ icon: i.icon, label: i.name })) },
    { kind: 'steps', title: 'Why Choose Lotos Root?', subtitle: 'Experience excellence in CAD services', items: whyChooseUs },
  ];

  return (
    <GuidePageTemplate
      eyebrow={'CAD Services'}
      titleLead={'Precision'}
      highlight={'CAD Solutions'}
      description={'Lotos Root is a leading provider of comprehensive CAD services, specializing in delivering high-quality design, drafting, and modeling solutions to clients across diverse industries. We are committed to precision, innovation, and customer satisfaction.'}
      image={'towers'}
      primaryLabel={'Get Started'}
      mission={{ title: "Our Mission", text: 'To provide exceptional CAD services that empower our clients to innovate, design, and manufacture with accuracy and efficiency. Our goal is to enhance the product development lifecycle through state-of-the-art design tools and methodologies.' }}
      services={{ title: 'Core Services', subtitle: 'Comprehensive CAD solutions for every stage of product development', items: coreServices }}
      sections={sections}
      cta={{ title: 'Ready to Transform Your Designs?', text: "Let's discuss how our CAD services can accelerate your product development and bring your ideas to life with precision.", primaryLabel: 'Start Your Project' }}
    />
  );
};

export default CADServicesContent;
