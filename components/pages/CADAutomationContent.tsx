import { 
  Code2, 
  Cpu, 
  Settings,  
  Target,
  Zap,
  Award,
  Wand2,
  Cloud,
  Box,
  Eye,
  Cog,
  Sparkles,
  GitBranch,
  Terminal
} from 'lucide-react';

import GuidePageTemplate, { type GuideSection } from '@/components/pages/GuidePageTemplate';

const CADAutomationContent = () => {
  const coreServices = [
    {
      id: 'automation',
      icon: Wand2,
      title: 'CAD Automation Solutions',
      description: 'Development of macros, scripts, and plugins for software like AutoCAD, SolidWorks, CATIA, and Revit. Automated parametric design for repetitive tasks and custom tools for complex workflows.',
      features: ['Macros & Scripts', 'Plugin Development', 'Parametric Design', 'Workflow Optimization']
    },
    {
      id: 'software-dev',
      icon: Code2,
      title: 'Custom CAD Software Development',
      description: 'Standalone CAD applications tailored to specific industry requirements, API development and integration for CAD platforms, and cloud-based CAD solutions for collaborative design.',
      features: ['Standalone Apps', 'API Development', 'Cloud Solutions', 'Custom Tools']
    },
    {
      id: 'config-tools',
      icon: Settings,
      title: 'Product Configuration Tools',
      description: 'Rule-based configurators for quick design iterations and seamless integration of CAD with Product Lifecycle Management (PLM) and Enterprise Resource Planning (ERP) systems.',
      features: ['Rule-Based Config', 'PLM Integration', 'ERP Integration', 'Design Automation']
    },
    {
      id: '3d-viz',
      icon: Eye,
      title: '3D Modeling & Visualization',
      description: 'High-quality 3D modeling, rendering, and simulations. Virtual reality (VR) and augmented reality (AR) integrations for enhanced visualization and immersive experiences.',
      features: ['3D Rendering', 'Simulations', 'VR Integration', 'AR Experiences']
    }
  ];

  const technologies = [
    {
      id: 'cad',
      category: 'CAD Platforms',
      items: ['AutoCAD', 'SolidWorks', 'CATIA', 'Creo', 'Revit', 'Rhino'],
      icon: Box
    },
    {
      id: 'programming',
      category: 'Programming Languages',
      items: ['Python', 'C#', 'VBA', 'C++', 'JavaScript'],
      icon: Terminal
    },
    {
      id: 'apis',
      category: 'APIs and Libraries',
      items: ['Autodesk API', 'SolidWorks API', 'Forge', 'Open CASCADE'],
      icon: GitBranch
    },
    {
      id: 'emerging',
      category: 'Emerging Tech',
      items: ['AI', 'ML', 'VR', 'AR', 'IoT'],
      icon: Sparkles
    }
  ];

  const whyChooseUs = [
    {
      id: 'innovation',
      icon: Sparkles,
      title: 'Innovation First',
      description: 'Cutting-edge automation solutions that push the boundaries of CAD technology.'
    },
    {
      id: 'efficiency',
      icon: Zap,
      title: 'Maximum Efficiency',
      description: 'Streamlined workflows that minimize errors and reduce design cycles significantly.'
    },
    {
      id: 'expertise',
      icon: Award,
      title: 'Deep Expertise',
      description: 'Years of experience in CAD automation across multiple platforms and industries.'
    },
    {
      id: 'custom',
      icon: Target,
      title: 'Tailored Solutions',
      description: 'Custom-built tools and applications designed for your specific requirements.'
    }
  ];

  const benefits = [
    { id: 'productivity', text: 'Enhanced productivity through automated workflows', icon: Zap },
    { id: 'errors', text: 'Reduced design errors with rule-based automation', icon: Target },
    { id: 'cycles', text: 'Shorter design cycles and faster time-to-market', icon: Cpu },
    { id: 'accuracy', text: 'Greater accuracy in engineering processes', icon: Award },
    { id: 'collaboration', text: 'Improved collaboration with cloud-based solutions', icon: Cloud },
    { id: 'visualization', text: 'Enhanced visualization with VR/AR integrations', icon: Eye }
  ];

  const sections: GuideSection[] = [
    { kind: 'tiles', title: 'Why Automate Your CAD?', subtitle: 'Transform your design process with automation', items: benefits.map((b) => ({ icon: b.icon, label: b.text })) },
    { kind: 'groups', title: 'Technologies We Use', subtitle: 'Cutting-edge tools and platforms for CAD automation', items: technologies.map((t) => ({ icon: t.icon, title: t.category, items: t.items })) },
    { kind: 'steps', title: 'Why Choose Lotos Root?', subtitle: 'Experience excellence in CAD automation', items: whyChooseUs },
  ];

  return (
    <GuidePageTemplate
      eyebrow={'CAD Automation & Development'}
      titleLead={'Automate Your'}
      highlight={'CAD Workflows'}
      description={'Lotos Root specializes in state-of-the-art CAD automation and development solutions, empowering businesses to enhance productivity, reduce design cycles, and achieve greater accuracy in engineering processes.'}
      image={'site'}
      primaryLabel={'Get Started'}
      mission={{ title: "Our Mission", text: 'To provide robust CAD automation solutions that simplify workflows, minimize errors, and deliver exceptional value to our clients worldwide. We combine cutting-edge technology with deep industry expertise.' }}
      services={{ title: 'Core Services', subtitle: 'Comprehensive CAD automation solutions', items: coreServices }}
      sections={sections}
      cta={{ title: 'Ready to Automate Your CAD Workflows?', text: "Let's discuss how our CAD automation solutions can transform your design process and boost productivity.", primaryLabel: 'Start Your Project' }}
    />
  );
};

export default CADAutomationContent;
