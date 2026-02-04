import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { getProjects, TRANSLATIONS } from '../constants';

interface ProjectsProps {
  lang: string;
  accentColor: { name: string; hex: string; rgb: string };
}

const Projects: React.FC<ProjectsProps> = ({ lang, accentColor }) => {
  const projects = getProjects(lang);
  const t = TRANSLATIONS[lang].projects;

  return (
    <div className="py-24 px-6 bg-slate-50/50 dark:bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 reveal text-center lg:text-left">
          <h2 className="text-[10px] font-black tracking-[0.4em] uppercase mb-4" style={{ color: accentColor.hex }}>{t.tag}</h2>
          <h3 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-slate-900 dark:text-white leading-none">
            {t.title}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group relative glass rounded-[2rem] overflow-hidden hover:translate-y-[-10px] transition-all duration-700 border border-slate-200 dark:border-white/10"
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 0 50px rgba(${accentColor.rgb}, 0.2)`;
                e.currentTarget.style.borderColor = `${accentColor.hex}66`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }}
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center space-x-4">
                  {project.github && (
                    <a href={project.github} className="p-4 bg-white text-black rounded-full hover:scale-110 active:scale-95 transition-all duration-300" style={{ color: 'black' }}>
                      <Github size={20} />
                    </a>
                  )}
                  <a href={project.link} className="p-4 bg-white text-black rounded-full hover:scale-110 active:scale-95 transition-all duration-300" style={{ color: 'black' }}>
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <div className="p-10 relative z-10">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-lg text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-gray-500 border border-slate-200 dark:border-white/5 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-2xl font-black mb-4 transition-colors uppercase tracking-tight text-slate-900 dark:text-white group-hover:opacity-80">{project.title}</h4>
                <p className="text-slate-500 dark:text-gray-500 text-sm leading-relaxed mb-8">
                  {project.description}
                </p>
                <a href={project.link} className="text-xs font-black tracking-widest uppercase flex items-center transition-all duration-300 group/link" style={{ color: `${accentColor.hex}cc` }}>
                  {t.viewCase} <ExternalLink size={14} className="ml-2 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </a>
              </div>

              {/* Neon glow effect on card hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[2rem]"
                style={{ 
                  background: `radial-gradient(circle at bottom right, rgba(${accentColor.rgb}, 0.1), transparent 70%)`,
                }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;