import { personalInfo } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="section-title">
          About <span>Me</span>
        </h2>
        
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-700 mb-4">
              I'm a final-year BSc Computing student at <strong className="text-primary">{personalInfo.education.university}</strong> 
              (graduating {personalInfo.education.graduation}) with a Diploma in Electrical Engineering. 
              I bridge the gap between <strong className="text-primary">frontend aesthetics</strong> and <strong className="text-primary">backend logic</strong>.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              My stack includes <strong>React, React Native, React Vite, React View, Tailwind CSS, Python, 
              JavaScript, PostgreSQL, MongoDB Atlas, and AI concepts</strong>. I love building responsive web apps, 
              cross-platform mobile apps, and data-driven solutions.
            </p>
          </div>
          
          <div className="bg-light rounded-xl p-6 shadow-md">
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between">
                <span className="font-semibold text-dark">📍 Location:</span>
                <span className="text-gray-700">{personalInfo.location}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between">
                <span className="font-semibold text-dark">🎓 Education:</span>
                <span className="text-gray-700">{personalInfo.education.degree} ({personalInfo.education.graduation}) | {personalInfo.education.diploma}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between">
                <span className="font-semibold text-dark">💼 Experience:</span>
                <span className="text-gray-700">Coding Assistant, Technical Support, Electrical Installer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;