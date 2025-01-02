import React from 'react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Hero() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              Yogesh P
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12">
            Full Stack Developer & Tech Enthusiast
          </p>
          <div className="flex justify-center space-x-6 mb-12">
            <SocialLink href="#" icon={<Github />} label="GitHub" />
            <SocialLink href="#" icon={<Linkedin />} label="LinkedIn" />
            <SocialLink href="#" icon={<Twitter />} label="Twitter" />
            <SocialLink href="#" icon={<Mail />} label="Email" />
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all">
            View My Work
          </button>
        </div>
      </div>
    </div>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      className="transform hover:scale-110 transition-transform duration-200"
      aria-label={label}
    >
      <div className="bg-gray-700 p-3 rounded-full hover:bg-gray-600">
        {icon}
      </div>
    </a>
  );
}