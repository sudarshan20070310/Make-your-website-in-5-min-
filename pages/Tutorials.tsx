import React, { useState } from 'react';
import { BookOpen, ChevronRight, ChevronDown, Code, Terminal, Layers, PlayCircle } from 'lucide-react';
import { Tutorial } from '../types';

const Tutorials: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('1');

  const tutorials: Tutorial[] = [
    {
      id: '1',
      title: 'HTML/CSS/JS Basics: Building Your First Site',
      category: 'Frontend',
      difficulty: 'Beginner',
      imageUrl: 'https://picsum.photos/seed/web/100/100',
      description: 'Learn the foundational technologies of the web. We will build a simple personal profile page from scratch.',
      steps: [
        { title: 'Project Setup', content: 'Create a folder named `my-site`. Inside, create `index.html`, `style.css`, and `script.js`.' },
        { title: 'HTML Structure', content: 'Open `index.html` and add the boilerplate `<!DOCTYPE html>` structure. Create a `<main>` tag for content.' },
        { title: 'Styling', content: 'Link your `style.css` in the `<head>`. Add `body { background: #f0f0f0; }` to test the connection.' },
      ]
    },
    {
      id: '2',
      title: 'Python Flask API Development',
      category: 'Backend',
      difficulty: 'Intermediate',
      imageUrl: 'https://picsum.photos/seed/python/100/100',
      description: 'Create a robust REST API using Python Flask. Learn routing, request handling, and returning JSON data.',
      steps: [
        { title: 'Environment', content: 'Run `python -m venv venv` and `pip install flask`.' },
        { title: 'Hello World App', content: 'Create `app.py`. Import Flask and define a route `@app.route("/")` that returns a dictionary.' },
        { title: 'Run Server', content: 'Execute `python app.py` and visit localhost:5000.' },
      ]
    },
    {
      id: '3',
      title: 'React.js Essentials: Components & State',
      category: 'Frontend',
      difficulty: 'Intermediate',
      imageUrl: 'https://picsum.photos/seed/react/100/100',
      description: 'Master modern frontend development. Understand Hooks, Props, and Component lifecycle.',
      steps: [
        { title: 'Create React App', content: 'Use Vite: `npm create vite@latest my-app -- --template react-ts`.' },
        { title: 'UseState Hook', content: 'Import `useState` from react. Create a counter: `const [count, setCount] = useState(0)`.' },
      ]
    },
    {
      id: '4',
      title: 'Building Mobile Apps with Flutter',
      category: 'Mobile',
      difficulty: 'Advanced',
      imageUrl: 'https://picsum.photos/seed/flutter/100/100',
      description: 'Cross-platform development using Dart and Flutter widgets.',
      steps: [
        { title: 'Scaffold', content: 'Understand the Scaffold widget which implements the basic material design visual layout structure.' },
        { title: 'Stateless vs Stateful', content: 'Learn when to use a Stateless widget versus a Stateful widget for dynamic content.' },
      ]
    },
  ];

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getIcon = (category: string) => {
    switch(category) {
      case 'Frontend': return <Code size={20} className="text-blue-500" />;
      case 'Backend': return <Terminal size={20} className="text-green-500" />;
      case 'Mobile': return <Layers size={20} className="text-purple-500" />;
      default: return <BookOpen size={20} className="text-slate-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Learning Hub</h1>
          <p className="text-lg text-slate-600">
            Master the art of building software with our curated guides.
          </p>
        </div>

        <div className="space-y-4">
          {tutorials.map((tutorial) => (
            <div 
              key={tutorial.id} 
              className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${
                expandedId === tutorial.id ? 'shadow-lg border-primary/30 ring-1 ring-primary/20' : 'shadow-sm border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                onClick={() => toggleExpand(tutorial.id)}
                className="w-full text-left p-6 flex items-start gap-4 focus:outline-none"
              >
                <div className="flex-shrink-0 mt-1">
                   <div className="p-2 bg-slate-100 rounded-lg">
                     {getIcon(tutorial.category)}
                   </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-bold text-slate-900">{tutorial.title}</h3>
                    {expandedId === tutorial.id ? <ChevronDown size={20} className="text-slate-400" /> : <ChevronRight size={20} className="text-slate-400" />}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-500 mb-2">
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wide">{tutorial.category}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wide ${
                      tutorial.difficulty === 'Beginner' ? 'text-green-600 bg-green-50' :
                      tutorial.difficulty === 'Intermediate' ? 'text-yellow-600 bg-yellow-50' : 'text-red-600 bg-red-50'
                    }`}>
                      {tutorial.difficulty}
                    </span>
                  </div>
                  <p className="text-slate-600">{tutorial.description}</p>
                </div>
              </button>

              <div 
                className={`transition-all duration-300 ease-in-out ${
                  expandedId === tutorial.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden bg-slate-50`}
              >
                <div className="p-6 border-t border-slate-100">
                  <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <PlayCircle size={16} /> Quick Steps
                  </h4>
                  <ul className="space-y-4">
                    {tutorial.steps.map((step, idx) => (
                      <li key={idx} className="relative pl-6 border-l-2 border-slate-200">
                        <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-slate-300"></div>
                        <span className="block text-sm font-bold text-slate-800">{step.title}</span>
                        <span className="block text-sm text-slate-600 mt-1">{step.content}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 text-primary text-sm font-medium hover:underline">
                    View Full Tutorial &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tutorials;
