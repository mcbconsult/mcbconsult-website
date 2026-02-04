
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = ['frontend', 'backend', 'ai', 'tools'] as const;

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h2 className="text-sm font-bold tracking-[0.2em] text-fuchsia-500 uppercase mb-4">Aptitude</h2>
        <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Technical Proficiency</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {categories.map((cat) => (
          <div key={cat}>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-gray-600 mb-8 pb-4 border-b border-white/5">{cat}</h4>
            <div className="space-y-6">
              {SKILLS.filter(s => s.category === cat).map((skill) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">{skill.name}</span>
                    <span className="text-xs font-mono text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 bg-gradient-to-r ${
                        cat === 'frontend' ? 'from-violet-600 to-fuchsia-600' :
                        cat === 'backend' ? 'from-cyan-600 to-blue-600' :
                        cat === 'ai' ? 'from-yellow-600 to-orange-600' :
                        'from-green-600 to-teal-600'
                      }`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
