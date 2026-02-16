
import React from 'react';
import { Terminal, Lightbulb, Wrench, BookOpen } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const LabChallenges = () => {
  const challenges = [
    { title: "Sign Language Interpreter Prototype", problem: "Create a prototype that converts sign language gestures to text/speech to increase inclusivity for the hearing-impaired.", approach: "Used computer vision techniques with OpenCV to capture hand gestures from video feed, then applied TensorFlow basics for gesture classification. Built a pipeline from video capture → gesture detection → text/speech output.", tools: ["Python", "OpenCV", "TensorFlow", "NumPy"], lessons: ["Real-time video processing requires optimized frame handling", "Model accuracy depends heavily on training data diversity", "Accessibility solutions need extensive user testing with target communities"] },
    { title: "M-Pesa Daraja API Integration Challenge", problem: "Integrate Safaricom's M-Pesa STK Push payment system into a PHP application running on localhost for testing e-commerce payment flows.", approach: "Set up Ngrok to expose localhost to the internet for callback URLs. Implemented OAuth token generation, STK Push request initiation, and callback handling. Managed sandbox vs production environments for testing.", tools: ["PHP", "Safaricom Daraja API", "Ngrok", "Postman", "XAMPP"], lessons: ["Ngrok is essential for testing payment callbacks on localhost", "OAuth token management requires proper expiry handling", "Always validate callback data to prevent fraudulent transactions", "Sandbox testing differs significantly from production behavior"] },
    { title: "Real-Time Chat System with Socket.io", problem: "Build a real-time messaging system supporting multiple rooms, typing indicators, and message persistence for the DevCollab platform.", approach: "Implemented WebSocket connections using Socket.io on Node.js backend. Designed event-driven architecture for join/leave rooms, message broadcasting, and typing indicators. Used MongoDB for message persistence with indexed queries.", tools: ["Node.js", "Socket.io", "MongoDB", "React", "TypeScript"], lessons: ["WebSocket connection management requires careful memory handling", "Event namespacing prevents conflicts in complex real-time apps", "Message persistence needs indexed queries for performance at scale", "Reconnection logic is critical for mobile network reliability"] },
    { title: "Role-Based Access Control Implementation", problem: "Design and implement a secure RBAC system for a loan management application with Admin and Officer roles having different permission levels.", approach: "Implemented JWT-based authentication with bcrypt password hashing. Created middleware for route protection and role verification. Designed MongoDB schemas with role fields and built React components that render conditionally based on user roles.", tools: ["JWT", "bcrypt", "Express.js Middleware", "MongoDB", "React"], lessons: ["Never trust client-side role checks alone — always verify on server", "JWT tokens should have reasonable expiration times", "Middleware chaining provides clean separation of auth concerns", "Role-based UI rendering improves UX but isn't a security measure"] }
  ];

  return (
    <section id="lab-challenges" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <ScrollReveal className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-4">Lab Challenges</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Hands-on technical challenges showcasing problem-solving, tools used, and key lessons learned.</p>
        </ScrollReveal>

        <div className="space-y-8 max-w-5xl mx-auto">
          {challenges.map((challenge, index) => (
            <ScrollReveal key={index} delay={index * 0.12}>
              <div className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-cyan-400/30 transition-colors">
                <div className="bg-gradient-to-r from-cyan-400/10 to-purple-600/10 p-6 border-b border-gray-700">
                  <div className="flex items-center gap-3">
                    <Terminal className="text-cyan-400" size={24} />
                    <h3 className="text-white font-bold text-xl">{challenge.title}</h3>
                  </div>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="text-purple-400" size={16} />
                      <h4 className="text-purple-400 font-semibold text-sm uppercase">Problem Statement</h4>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{challenge.problem}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="text-yellow-400" size={16} />
                      <h4 className="text-yellow-400 font-semibold text-sm uppercase">Approach</h4>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{challenge.approach}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench className="text-cyan-400" size={16} />
                      <h4 className="text-cyan-400 font-semibold text-sm uppercase">Tools Used</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {challenge.tools.map((tool, i) => (
                        <span key={i} className="bg-gray-700 text-cyan-300 px-3 py-1 rounded-full text-xs font-medium">{tool}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-green-400 font-semibold text-sm uppercase mb-2">🔑 Key Lessons Learned</h4>
                    <ul className="space-y-1">
                      {challenge.lessons.map((lesson, i) => (
                        <li key={i} className="text-gray-400 text-sm flex items-start gap-2">
                          <span className="text-green-400 mt-1">•</span>
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LabChallenges;
