
import React from 'react';
import { ExternalLink, Github, Server, Globe, CreditCard, Users, Bug, Building2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Projects = () => {
  const projects = [
    { icon: Globe, title: "CodeBest Hosting & Domain Services", year: "2025", description: "Built a professional hosting and domain platform with integrated packages for businesses. Features include Hosting Plans (Basic, Business, Premium), SSL, Email accounts, backups, and priority support.", tech: ["Node.js", "Express", "MongoDB Atlas", "React.js", "PayPal REST SDK"], features: ["Hosting Plans", "SSL Integration", "PayPal & Credit Card Payments", "Priority Support"] },
    { icon: Users, title: "DevCollab – Global Developer Collaboration", year: "2025", description: "Full-stack collaboration platform enabling developers worldwide to connect, chat, and build projects together. Real-time chat with Socket.io, user profiles categorized by skills and regions.", tech: ["React", "TypeScript", "Node.js", "MongoDB", "Socket.io", "TailwindCSS", "JWT"], features: ["Real-time Chat", "Team Management", "Task Management", "Developer Profiles"] },
    { icon: Building2, title: "Loan Management System", year: "2025", description: "Full-featured loan management system enabling loan processing, payment tracking, borrower management, and automated balance updates with role-based access control.", tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "React Query"], features: ["Loan Processing", "Payment Tracking", "Role-based Access", "Offline Operations"] },
    { icon: Bug, title: "Full-Stack Bug Tracker", year: "2025", description: "MERN stack capstone project with authentication, role-based access, bug reporting, and status tracking. Deployed on Railway (backend) and Vercel (frontend).", tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Jest"], features: ["Bug Reporting", "Status Tracking", "Role-based Access", "Unit Testing"] },
    { icon: CreditCard, title: "M-Pesa API Integration", year: "2025", description: "Integrated M-Pesa STK Push for seamless payments using Safaricom Daraja API. Built with PHP backend and tested on localhost using Ngrok for e-commerce solutions.", tech: ["PHP", "Safaricom Daraja API", "Ngrok", "MySQL"], features: ["STK Push", "Payment Verification", "E-commerce Integration", "Localhost Testing"] },
    { icon: Server, title: "Event Management System with Ticketing", year: "2025", description: "Full-stack MERN application with event creation, user registration, and real-time ticketing. RESTful API development, authentication, notifications, and comprehensive testing.", tech: ["MongoDB", "Express.js", "React.js", "Node.js"], features: ["Event Creation", "Real-time Ticketing", "User Registration", "Notifications"] }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 mb-4">Projects</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">A showcase of real-world projects demonstrating my full-stack development capabilities.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group h-full">
                  <div className="bg-gradient-to-r from-cyan-400 to-purple-600 p-6 flex items-center gap-4">
                    <IconComponent className="text-white" size={32} />
                    <div>
                      <h3 className="text-white font-bold text-lg">{project.title}</h3>
                      <span className="text-cyan-100 text-sm">{project.year}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
                    <div className="mb-4">
                      <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Key Features</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.features.map((feature, i) => (
                          <span key={i} className="text-xs bg-cyan-50 text-cyan-700 px-2 py-1 rounded-full">{feature}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((t, i) => (
                          <span key={i} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
