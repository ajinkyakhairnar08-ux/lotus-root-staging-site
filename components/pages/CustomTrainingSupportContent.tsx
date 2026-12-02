import { 
  GraduationCap, 
  Users, 
  Monitor,  
  Target,
  Award,
  BookOpen,
  Headphones,
  Wrench,
  Video,
  FileText,
  CheckCircle2,
  Clock,
  Globe,
  Settings
} from 'lucide-react';

import GuidePageTemplate, { type GuideSection } from '@/components/pages/GuidePageTemplate';

const CustomTrainingSupportContent = () => {
  const coreServices = [
    {
      id: 'custom-training',
      icon: GraduationCap,
      title: 'Custom CAD Training Programs',
      description: 'Tailored training for industry-standard software like AutoCAD, Inventor, SolidWorks, Creo, CATIA, Revit, and more. From beginner to advanced levels with specialized training in parametric design, 3D modeling, and simulation.',
      features: ['AutoCAD', 'Inventor', 'SolidWorks', 'Creo', 'CATIA', 'Revit']
    },
    {
      id: 'workshops',
      icon: Award,
      title: 'Workshops & Certification Courses',
      description: 'Hands-on workshops for individuals and teams with certification programs aligned with industry requirements. Focus on real-world applications and problem-solving.',
      features: ['Hands-on Learning', 'Industry Certifications', 'Real-world Projects', 'Problem Solving']
    },
    {
      id: 'remote-training',
      icon: Globe,
      title: 'On-Site & Remote Training',
      description: 'On-site corporate training tailored to organizational needs and online training sessions with flexible schedules. Interactive learning modules and practice projects.',
      features: ['Corporate Training', 'Online Sessions', 'Flexible Schedules', 'Interactive Modules']
    },
    {
      id: 'support',
      icon: Headphones,
      title: 'CAD Support Services',
      description: 'Technical support for troubleshooting CAD software issues. Assistance with installing, configuring, and optimizing CAD tools. Guidance on utilizing APIs and customizing workflows.',
      features: ['Troubleshooting', 'Installation Help', 'Configuration', 'API Guidance']
    },
    {
      id: 'workflow',
      icon: Settings,
      title: 'Custom Workflow Optimization',
      description: 'Development of bespoke templates, libraries, and macros to streamline repetitive tasks. Training on automating processes using CAD plugins and scripting. Advanced solutions for integrating CAD with PLM/ERP systems.',
      features: ['Custom Templates', 'Macro Development', 'Process Automation', 'PLM/ERP Integration']
    }
  ];

  const trainingFormats = [
    {
      id: 'onsite',
      icon: Users,
      title: 'On-Site Training',
      description: 'In-person training at your location for teams and organizations.'
    },
    {
      id: 'online',
      icon: Video,
      title: 'Live Online Sessions',
      description: 'Interactive virtual training with real-time instructor interaction.'
    },
    {
      id: 'self-paced',
      icon: Clock,
      title: 'Self-Paced Learning',
      description: 'Flexible learning modules you can complete at your own pace.'
    },
    {
      id: 'hybrid',
      icon: Monitor,
      title: 'Hybrid Programs',
      description: 'Combination of online and on-site training for maximum flexibility.'
    }
  ];

  const softwareCovered = [
    { id: 'autocad', name: 'AutoCAD', level: 'All Levels' },
    { id: 'inventor', name: 'Inventor', level: 'All Levels' },
    { id: 'solidworks', name: 'SolidWorks', level: 'All Levels' },
    { id: 'creo', name: 'Creo', level: 'All Levels' },
    { id: 'catia', name: 'CATIA', level: 'All Levels' },
    { id: 'revit', name: 'Revit', level: 'All Levels' }
  ];

  const whyChooseUs = [
    {
      id: 'expert',
      icon: Award,
      title: 'Expert Instructors',
      description: 'Industry veterans with years of real-world CAD experience.'
    },
    {
      id: 'customized',
      icon: Target,
      title: 'Customized Content',
      description: 'Training programs tailored to your specific needs and industry.'
    },
    {
      id: 'practical',
      icon: Wrench,
      title: 'Practical Focus',
      description: 'Hands-on exercises and real-world project-based learning.'
    },
    {
      id: 'ongoing',
      icon: Headphones,
      title: 'Ongoing Support',
      description: 'Continuous support even after training completion.'
    }
  ];

  const trainingBenefits = [
    { id: 'skill', text: 'Enhanced skill proficiency across CAD platforms' },
    { id: 'productivity', text: 'Increased productivity and efficiency' },
    { id: 'errors', text: 'Reduced errors and rework' },
    { id: 'confidence', text: 'Greater confidence in using advanced features' },
    { id: 'certification', text: 'Industry-recognized certifications' },
    { id: 'best', text: 'Knowledge of best practices and workflows' }
  ];

  const sections: GuideSection[] = [
    { kind: 'cards', title: 'Training Formats', subtitle: 'Flexible learning options to suit your needs', items: trainingFormats },
    { kind: 'tiles', title: 'Software We Cover', subtitle: 'Industry-leading CAD software training', items: softwareCovered.map((s) => ({ label: s.name, sub: s.level })) },
    { kind: 'tiles', title: 'Training Benefits', subtitle: "What you'll gain from our training programs", items: trainingBenefits.map((b) => ({ label: b.text })) },
    { kind: 'steps', title: 'Why Choose Lotos Root?', subtitle: 'Experience excellence in CAD training', items: whyChooseUs },
  ];

  return (
    <GuidePageTemplate
      eyebrow={'Custom Training & Support'}
      titleLead={'Expert'}
      highlight={'CAD Training'}
      description={'Lotos Root is a premier provider of Custom CAD Training and Support Services, specializing in empowering professionals and organizations to excel in computer-aided design. We ensure our clients gain mastery over leading CAD software and tools.'}
      image={'resi'}
      primaryLabel={'Get Started'}
      mission={{ title: "Our Mission", text: 'To deliver high-quality, customized training and support services, fostering innovation and efficiency in CAD workflows while ensuring long-term success for our clients.' }}
      services={{ title: 'Core Services', subtitle: 'Comprehensive training and support solutions', items: coreServices }}
      sections={sections}
      cta={{ title: 'Ready to Elevate Your CAD Skills?', text: "Let's discuss how our custom training programs can empower your team to excel in CAD design and development.", primaryLabel: 'Start Training' }}
    />
  );
};

export default CustomTrainingSupportContent;
