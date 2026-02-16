
import React from 'react';
import { GraduationCap, Briefcase, Award, Code } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Resume = () => {
  const education = [
    { degree: "Diploma in Computer Programming", institution: "Borabu Technical Training Institute", period: "2023 – Present (Expected 2026)", details: "Specialized in programming, databases, and system design. Coursework includes Software Engineering, Databases (MySQL, MongoDB), Computer Networks, and Emerging Technologies." },
    { degree: "Certificate in MERN Stack Web Development", institution: "PLP Academy", period: "Graduated 2025", details: "Intensive certification in MongoDB, Express.js, React.js, Node.js. Gained hands-on expertise in designing, developing, testing, and deploying full-stack web applications." },
    { degree: "Kenya Certificate of Secondary Education (KCSE)", institution: "Kipkeikei Boys High School", period: "2018 – 2021", details: "Grade: C+ (51 points). Subjects: Mathematics, Biology, Chemistry, Physics, English, Kiswahili, History, CRE." }
  ];

  const experience = [
    { role: "Full Stack Developer", company: "DevCollab – Global Developer Collaboration System", period: "October 2025", details: "Developed a full-stack collaboration platform with React, TypeScript, Node.js, MongoDB, Socket.io. Designed RESTful APIs, integrated real-time chat, JWT authentication, and deployed on Vercel/Railway." },
    { role: "Full Stack Developer", company: "Loan Management System (Company Internal Project)", period: "August – October 2025", details: "Built loan processing, payment tracking, and borrower management system. Integrated JWT auth, role-based access control for Admin and Officer roles. Deployed on local network with MongoDB." },
    { role: "Industrial Attachment", company: "ABC Technologies", period: "2024", details: "Assisted in frontend development and bug fixing. Worked on client-facing websites using HTML, CSS, and JavaScript. Gained exposure to Agile methods, Git workflows, and real client projects." }
  ];

  const skills = {
    "Languages": ["Python", "Java", "C#", "JavaScript (ES6+)", "PHP"],
    "Frontend": ["React.js", "HTML5", "CSS3", "TailwindCSS", "Bootstrap"],
    "Backend": ["Node.js", "Express.js", "PHP"],
    "Databases": ["MongoDB (Atlas)", "MySQL", "SQLite", "PostgreSQL"],
    "Tools": ["Git", "GitHub", "Postman", "VS Code", "XAMPP", "Ngrok", "Vercel", "Railway"],
    "Testing": ["Jest", "Mocha", "Postman API Testing", "TDD"]
  };

  const certifications = [
    "MERN Stack Web Development – PLP Academy (2025)",
    "Full-Stack JavaScript Development – Self-taught & Project-based",
    "M-Pesa Daraja API Integration – Safaricom (2025)"
  ];

  return (
    <section id="resume" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-4">Resume</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">My academic background, work experience, certifications, and technical skills.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <ScrollReveal direction="left">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-cyan-400" size={28} />
              <h2 className="text-2xl font-bold text-white">Education</h2>
            </div>
            <div className="space-y-6">
              {education.map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.15}>
                  <div className="relative pl-6 border-l-2 border-cyan-400/30">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-cyan-400 rounded-full"></div>
                    <div className="bg-gray-800 rounded-xl p-6">
                      <span className="text-cyan-400 text-sm font-semibold">{item.period}</span>
                      <h3 className="text-white font-bold text-lg mt-1">{item.degree}</h3>
                      <p className="text-purple-400 text-sm mb-2">{item.institution}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.details}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="text-cyan-400" size={28} />
              <h2 className="text-2xl font-bold text-white">Work Experience</h2>
            </div>
            <div className="space-y-6">
              {experience.map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.15}>
                  <div className="relative pl-6 border-l-2 border-purple-400/30">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-purple-400 rounded-full"></div>
                    <div className="bg-gray-800 rounded-xl p-6">
                      <span className="text-purple-400 text-sm font-semibold">{item.period}</span>
                      <h3 className="text-white font-bold text-lg mt-1">{item.role}</h3>
                      <p className="text-cyan-400 text-sm mb-2">{item.company}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.details}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="max-w-6xl mx-auto mt-16">
          <div className="flex items-center gap-3 mb-8">
            <Award className="text-cyan-400" size={28} />
            <h2 className="text-2xl font-bold text-white">Certifications</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-gray-800 border border-cyan-400/20 rounded-xl p-5 hover:border-cyan-400/50 transition-colors">
                  <p className="text-gray-300 text-sm">{cert}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal className="max-w-6xl mx-auto mt-16">
          <div className="flex items-center gap-3 mb-8">
            <Code className="text-cyan-400" size={28} />
            <h2 className="text-2xl font-bold text-white">Technical Skills</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], index) => (
              <ScrollReveal key={category} delay={index * 0.08}>
                <div className="bg-gray-800 rounded-xl p-6">
                  <h3 className="font-bold text-cyan-400 mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, i) => (
                      <span key={i} className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs">{skill}</span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Resume;
