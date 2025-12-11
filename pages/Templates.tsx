import React from 'react';
import { Download, Monitor, Smartphone, Server } from 'lucide-react';
import { Template } from '../types';

const Templates: React.FC = () => {
  const templates: Template[] = [
    {
      id: '1',
      title: 'Modern SaaS Landing Page',
      description: 'A high-converting landing page built with React 18 and Tailwind CSS. Includes pricing tables, hero section, and newsletter signup.',
      techStack: ['React', 'Tailwind', 'Vite'],
      imageUrl: 'https://picsum.photos/seed/saas/600/400',
      downloadUrl: '#',
    },
    {
      id: '2',
      title: 'E-commerce Dashboard',
      description: 'Admin dashboard for online stores. Features charts, order management tables, and dark mode support.',
      techStack: ['Vue.js', 'Chart.js', 'Bootstrap'],
      imageUrl: 'https://picsum.photos/seed/dashboard/600/400',
      downloadUrl: '#',
    },
    {
      id: '3',
      title: 'Social Network App UI',
      description: 'Mobile-first social media layout. Feed, profile, and messaging views ready to be connected to a backend.',
      techStack: ['Flutter', 'Dart'],
      imageUrl: 'https://picsum.photos/seed/mobile/600/400',
      downloadUrl: '#',
    },
    {
      id: '4',
      title: 'Portfolio for Developers',
      description: 'Minimalist personal portfolio website to showcase projects and resume. SEO optimized and fast.',
      techStack: ['HTML5', 'CSS3', 'JavaScript'],
      imageUrl: 'https://picsum.photos/seed/portfolio/600/400',
      downloadUrl: '#',
    },
    {
      id: '5',
      title: 'Restaurant Ordering System',
      description: 'Full layout for a food delivery or restaurant ordering app with cart functionality.',
      techStack: ['React Native', 'Redux'],
      imageUrl: 'https://picsum.photos/seed/food/600/400',
      downloadUrl: '#',
    },
    {
      id: '6',
      title: 'API Starter Kit',
      description: 'Node.js Express boilerplate with authentication, database connection, and Swagger documentation.',
      techStack: ['Node.js', 'Express', 'MongoDB'],
      imageUrl: 'https://picsum.photos/seed/code/600/400',
      downloadUrl: '#',
    },
  ];

  const handleDownload = (templateTitle: string) => {
    // Simulating a download for the frontend-only demo
    alert(`Starting download for: ${templateTitle}.zip`);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Ready-to-Use Templates</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Jumpstart your development with our professionally designed, clean-code templates. Open source and free to use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div key={template.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="relative overflow-hidden h-48">
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors z-10" />
                <img 
                  src={template.imageUrl} 
                  alt={template.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-3">
                  {template.techStack.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-2">{template.title}</h3>
                <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">
                  {template.description}
                </p>

                <button
                  onClick={() => handleDownload(template.title)}
                  className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:text-primary hover:border-blue-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Download size={18} /> Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Templates;
