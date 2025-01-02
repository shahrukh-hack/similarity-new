import React from 'react';
import { Code2, Cpu, Globe } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">About Me</h2>
          <p className="mt-4 text-xl text-gray-600">
            Passionate about creating innovative solutions through code
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Code2 className="w-8 h-8" />}
            title="Web Development"
            description="Building responsive and performant web applications using modern technologies"
          />
          <FeatureCard
            icon={<Cpu className="w-8 h-8" />}
            title="Software Engineering"
            description="Designing scalable and maintainable software solutions"
          />
          <FeatureCard
            icon={<Globe className="w-8 h-8" />}
            title="Open Source"
            description="Contributing to and maintaining open source projects"
          />
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            With over X years of experience in software development, I specialize in creating
            efficient and elegant solutions to complex problems. My passion lies in building
            scalable applications and contributing to open-source projects.
          </p>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="text-blue-500 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}