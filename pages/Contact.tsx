import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'general',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', type: 'general', message: '' });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-slate-600">
            Have questions or want to request a custom app build? We're here to help.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
          {submitted ? (
            <div className="text-center py-12 animate-fade-in-up">
              <div className="h-16 w-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
              <p className="text-slate-600">
                Thank you for reaching out. Our team will get back to you within 24 hours.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-6 text-primary font-medium hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    type="text"
                    id="name"
                    required
                    className="block w-full rounded-lg border-slate-300 border p-3 focus:ring-primary focus:border-primary sm:text-sm"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                <div className="mt-1">
                  <input
                    type="email"
                    id="email"
                    required
                    className="block w-full rounded-lg border-slate-300 border p-3 focus:ring-primary focus:border-primary sm:text-sm"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-slate-700">Inquiry Type</label>
                <select
                  id="type"
                  className="mt-1 block w-full rounded-lg border-slate-300 border p-3 focus:ring-primary focus:border-primary sm:text-sm bg-white"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option value="general">General Support</option>
                  <option value="custom">Request Custom App/Website</option>
                  <option value="partnership">Partnership</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                <div className="mt-1">
                  <textarea
                    id="message"
                    rows={4}
                    required
                    className="block w-full rounded-lg border-slate-300 border p-3 focus:ring-primary focus:border-primary sm:text-sm"
                    placeholder="Tell us about your project or question..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
              >
                <Send size={18} /> Send Message
              </button>
            </form>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
          <div className="p-4">
            <Mail className="h-6 w-6 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-900">Email Support</p>
            <p className="text-sm text-slate-500">support@buildcrafthub.com</p>
          </div>
          <div className="p-4">
            <MessageSquare className="h-6 w-6 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-900">Live Chat</p>
            <p className="text-sm text-slate-500">Available Mon-Fri, 9am-5pm EST</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
