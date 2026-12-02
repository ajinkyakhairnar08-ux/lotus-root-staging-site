import { 
  Database, 
  GitBranch, 
  Settings, 
  RefreshCw,  
  Layers,
  Factory, 
  Car, 
  Smartphone, 
  Droplet, 
  Pill,
  Target,
  Zap,
  Award,
  BookOpen,
  Shield,
  Link,
  FileText,
  Users,
  Cog
} from 'lucide-react';

import GuidePageTemplate, { type GuideSection } from '@/components/pages/GuidePageTemplate';

const PDMPLMContent = () => {
  const coreServices = [
    {
      id: 'vault-impl',
      icon: Database,
      title: 'Autodesk Vault Implementation & Consulting',
      description: 'We offer expert implementation services for Autodesk Vault, helping companies manage, control, and track their design data securely. Our consulting services ensure Vault is tailored to meet your specific requirements.',
      features: ['Data management', 'Version control', 'Security setup', 'Custom configuration']
    },
    {
      id: 'vault-custom',
      icon: Settings,
      title: 'Autodesk Vault Customization',
      description: 'Our team specializes in customizing Vault workflows, automating processes, and integrating with other enterprise systems like ERP, CRM to ensure seamless data flow across departments.',
      features: ['Workflow automation', 'ERP integration', 'CRM integration', 'Custom processes']
    },
    {
      id: 'pdm-integration',
      icon: Link,
      title: 'PDM and PLM Integration',
      description: 'We assist companies in integrating Autodesk Vault with Autodesk Fusion 360 Manage (PLM) to unify product data management and lifecycle management for efficient tracking.',
      features: ['Unified platform', 'Data synchronization', 'Lifecycle tracking', 'Process alignment']
    },
    {
      id: 'fusion-impl',
      icon: Layers,
      title: 'Fusion 360 Manage Implementation',
      description: 'As experts in Fusion 360 Manage, we help companies implement PLM systems that manage product development, BOMs, change management, and compliance processes.',
      features: ['BOM management', 'Change management', 'Compliance tracking', 'Unified platform']
    },
    {
      id: 'data-migration',
      icon: RefreshCw,
      title: 'Data Migration Services',
      description: 'Our team provides comprehensive data migration services, ensuring smooth transition from legacy PDM/PLM systems to Autodesk Vault or Fusion 360 Manage with zero data loss.',
      features: ['Legacy migration', 'Data integrity', 'Zero downtime', 'Complex structures']
    },
    {
      id: 'plm-optimization',
      icon: Zap,
      title: 'PLM Process Optimization',
      description: 'We work with companies to streamline their product lifecycle management processes, from development and design to manufacturing, focusing on workflow optimization.',
      features: ['Process streamlining', 'Workflow optimization', 'Data consistency', 'Team collaboration']
    },
    {
      id: 'training-support',
      icon: BookOpen,
      title: 'Training & Support',
      description: 'We provide ongoing support and training for Autodesk Vault and Fusion 360 Manage users, ensuring teams can efficiently utilize these tools and drive maximum value.',
      features: ['User training', 'Ongoing support', 'Best practices', 'Documentation']
    }
  ];

  const industries = [
    { id: 'manufacturing', icon: Factory, name: 'Manufacturing' },
    { id: 'automotive', icon: Car, name: 'Automotive' },
    { id: 'electronics', icon: Smartphone, name: 'Consumer Electronics' },
    { id: 'machinery', icon: Cog, name: 'Industrial Machinery' },
    { id: 'oil-gas', icon: Droplet, name: 'Oil & Gas Industry' },
    { id: 'pharma', icon: Pill, name: 'Pharmaceutical & Chemical' }
  ];

  const certifications = [
    { id: 'vault-cert', icon: Award, title: 'Autodesk Vault Certified Professionals' },
    { id: 'compliance', icon: Shield, title: 'Industry-Specific Compliance' },
    { id: 'standards', icon: FileText, title: 'Regulatory Standards Adherence' }
  ];

  const technologies = [
    { id: 'pdm', category: 'PDM Solutions', items: ['Autodesk Vault Basic', 'Vault Workgroup', 'Vault Professional'] },
    { id: 'plm', category: 'PLM Solutions', items: ['Autodesk Fusion 360 Manage'] },
    { id: 'cad', category: 'CAD Platforms', items: ['Autodesk Inventor', 'AutoCAD', 'SolidWorks', 'Creo'] },
    { id: 'integration', category: 'Integration', items: ['ERP Systems', 'CRM Platforms', 'Enterprise Systems'] }
  ];

  const whyChooseUs = [
    {
      id: 'expertise',
      icon: Target,
      title: 'Deep Expertise',
      description: 'Specialized knowledge in Autodesk PDM/PLM ecosystem and implementation.'
    },
    {
      id: 'integration',
      icon: Link,
      title: 'Seamless Integration',
      description: 'Connect your PDM/PLM with existing enterprise systems effortlessly.'
    },
    {
      id: 'support',
      icon: Users,
      title: 'Dedicated Support',
      description: 'Ongoing training and support to ensure maximum ROI from your investment.'
    },
    {
      id: 'efficiency',
      icon: Zap,
      title: 'Process Efficiency',
      description: 'Streamlined workflows that reduce time-to-market and improve collaboration.'
    }
  ];

  const sections: GuideSection[] = [
    { kind: 'tiles', title: 'Industries We Serve', subtitle: 'Delivering PDM/PLM excellence across diverse sectors', items: industries.map((i) => ({ icon: i.icon, label: i.name })) },
    { kind: 'tiles', title: 'Certifications & Compliance', items: certifications.map((c) => ({ icon: c.icon, label: c.title })) },
    { kind: 'groups', title: 'Technologies & Tools', items: technologies.map((t) => ({ title: t.category, items: t.items })) },
    { kind: 'steps', title: 'Why Choose Lotos Root?', subtitle: 'Experience excellence in PDM/PLM services', items: whyChooseUs },
  ];

  return (
    <GuidePageTemplate
      eyebrow={'PDM/PLM Services'}
      titleLead={'Product Data'}
      highlight={'Management'}
      description={'Lotos Root is a specialized provider of Autodesk PDM and PLM services, helping businesses streamline their product development processes, improve collaboration, and enhance data management efficiency across the entire lifecycle.'}
      image={'team'}
      primaryLabel={'Get Started'}
      services={{ title: 'Core Services', subtitle: 'End-to-end PDM/PLM solutions for your business', items: coreServices }}
      sections={sections}
      cta={{ title: 'Ready to Streamline Your Product Lifecycle?', text: "Let's discuss how our PDM/PLM services can transform your product development process and improve collaboration across teams.", primaryLabel: 'Start Your Project' }}
    />
  );
};

export default PDMPLMContent;
