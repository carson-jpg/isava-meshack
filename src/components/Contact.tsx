
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, Github, Linkedin } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import ScrollReveal from './ScrollReveal';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('https://formspree.io/f/xdkevvov', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast({ title: "Message sent successfully!", description: "Thank you for reaching out. I'll get back to you soon." });
        setFormData({ name: '', email: '', message: '' });
      } else { throw new Error('Failed'); }
    } catch { toast({ title: "Error sending message", description: "Please try again or contact me directly via email.", variant: "destructive" }); }
    finally { setIsSubmitting(false); }
  };

  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 mb-4">Get In Touch</h1>
        </ScrollReveal>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12">
            <ScrollReveal className="lg:w-1/3" direction="left">
              <div className="space-y-8">
                <div className="text-center">
                  <MapPin className="mx-auto mb-4 text-cyan-500" size={32} />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Address</h3>
                  <p className="text-gray-600">Nairobi / Kitale</p>
                  <p className="text-gray-600">Kenya</p>
                </div>
                <div className="text-center">
                  <Phone className="mx-auto mb-4 text-cyan-500" size={32} />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Phone</h3>
                  <p className="text-gray-600">+254 716 608 367</p>
                </div>
                <div className="text-center">
                  <Mail className="mx-auto mb-4 text-cyan-500" size={32} />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Email</h3>
                  <p className="text-gray-600">isavameshack@gmail.com</p>
                </div>
                <div className="flex justify-center gap-4 pt-4">
                  <a href="https://www.linkedin.com/in/Carson%20De%20Galyan" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200"><Linkedin size={20} /></a>
                  <a href="https://github.com/Carson-jpg" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-gray-800 text-white rounded-full hover:bg-cyan-400 hover:text-gray-900 transition-all duration-200"><Github size={20} /></a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:w-2/3" direction="right">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-4">Send me a message</h2>
                <p className="text-gray-600 mb-8">Have a project in mind or want to collaborate? Feel free to reach out. I'd love to hear from you.</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleInputChange} required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200" />
                  <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleInputChange} required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200" />
                  <textarea name="message" placeholder="Your message" value={formData.message} onChange={handleInputChange} required rows={6} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-200 resize-none" />
                  <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-cyan-400 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-cyan-500 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    {isSubmitting ? 'Sending...' : (<><Send size={20} /> Send Now</>)}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
