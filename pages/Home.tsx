import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Layout, Code, Users, Star } from 'lucide-react';
import { Testimonial } from '../types';

const Home: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Sarah Jenkins',
      role: 'Freelance Developer',
      avatar: 'https://picsum.photos/seed/sarah/100/100',
      text: "BuildCraft's AI builder saved me weeks of architectural planning. I just typed my idea, and it gave me a full tech stack and file structure in seconds.",
    },
    {
      id: '2',
      name: 'Michael Chen',
      role: 'Startup Founder',
      avatar: 'https://picsum.photos/seed/michael/100/100',
      text: "The templates are production-ready. I downloaded the React dashboard template and had my MVP running the same day. Highly recommended!",
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      role: 'CS Student',
      avatar: 'https://picsum.photos/seed/elena/100/100',
      text: "The tutorials are so clear. I finally understand how to connect a Flask backend to a React frontend thanks to their step-by-step guides.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-primary text-white pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-semibold mb-6 animate-fade-in-up">
            ✨ Now powered by Gemini 2.5
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Create Apps & Websites <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Faster With AI
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            From idea to code in minutes. Generate full project structures, download premium templates, and master modern tech stacks.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link
              to="/ai-builder"
              className="px-8 py-4 rounded-full bg-primary hover:bg-blue-600 text-white font-bold text-lg shadow-lg hover:shadow-blue-500/50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Start Building <ArrowRight size={20} />
            </Link>
            <Link
              to="/templates"
              className="px-8 py-4 rounded-full bg-slate-700/50 hover:bg-slate-700 backdrop-blur-sm border border-slate-600 text-white font-bold text-lg transition-all flex items-center justify-center gap-2"
            >
              Get Templates <Layout size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Why BuildCraft Hub?</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to ship products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="h-12 w-12 rounded-xl bg-blue-100 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Cpu size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">AI Builder</h3>
              <p className="text-slate-600">
                Describe your dream app, and our Gemini-powered AI will generate code, file structures, and implementation guides instantly.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Layout size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Premium Templates</h3>
              <p className="text-slate-600">
                Skip the setup. Download clean, responsive, and modern templates for React, Vue, Flutter, and HTML5.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="h-12 w-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Code size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Expert Tutorials</h3>
              <p className="text-slate-600">
                Learn by doing. Step-by-step guides covering full-stack development, API integration, and deployment.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="h-12 w-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Custom Dev</h3>
              <p className="text-slate-600">
                Need more help? Request custom development services from our team of expert software engineers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center text-slate-900 mb-16">Trusted by Developers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
                <div className="absolute -top-4 left-8 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  Verified User
                </div>
                <div className="flex items-center gap-4 mb-6 mt-2">
                  <img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full object-cover border-2 border-white shadow-md" />
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 italic">"{t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
