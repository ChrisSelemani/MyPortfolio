import { skills } from '../data/portfolioData';
import { FaCode, FaServer, FaDatabase, FaRobot, FaTools } from 'react-icons/fa';

const Skills = () => {
  const categories = [
    { key: 'frontend', title: 'Frontend Development', icon: FaCode, color: 'text-blue-600' },
    { key: 'backend', title: 'Backend Development', icon: FaServer, color: 'text-green-600' },
    { key: 'databases', title: 'Databases', icon: FaDatabase, color: 'text-purple-600' },
    { key: 'dataAI', title: 'Data & AI', icon: FaRobot, color: 'text-red-600' },
    { key: 'tools', title: 'Tools & Soft Skills', icon: FaTools, color: 'text-orange-600' }
  ];

  return (
    <section id="skills" className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>
        
        <div className="max-w-5xl mx-auto space-y-8">
          {categories.map((category) => {
            const Icon = category.icon;
            const skillList = skills[category.key];
            
            return (
              <div key={category.key} className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Icon className={category.color} />
                  <span>{category.title}</span>
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill, idx) => (
                    <div key={idx} className="skill-tag group">
                      {skill.icon && <skill.icon className="inline mr-2 text-primary" />}
                      {skill.name}
                      {skill.level && (
                        <span className="ml-2 text-xs text-gray-500 group-hover:text-primary">
                          ({skill.level})
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;