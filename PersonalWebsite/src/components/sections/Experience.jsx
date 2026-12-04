import claidLogo from '../../assets/companies/claid.png';
import heidenhainLogo from '../../assets/companies/heidenhain.svg';
import bitsLogo from '../../assets/companies/bits-and-pretzels.png';
import bitsPhoto from '../../assets/Personal/bits-and-pretzels-team.jpg';

const Experience = () => {
  const experiences = [
    {
      company: 'Claid GmbH, Munich',
      logo: claidLogo,
      logoClass: 'w-44',
      role: 'AI and Backend Engineer',
      subtitle: 'Part of the founding team',
      period: 'Jun 2026 - Present',
      highlight: true,
      tasks: [
        'Develop AI-powered workflows to automate document processing and report generation for insolvency professionals.',
        'Build backend services that transform unstructured case documents into structured data for insolvency case management.',
        'Implement LLM-based extraction and drafting workflows for legal reports.'
      ],
      technologies: ['Python', 'FastAPI', 'PostgreSQL', 'LangGraph', 'AWS']
    },
    {
      company: 'Bits & Pretzels',
      logo: bitsLogo,
      logoClass: 'w-40',
      photo: bitsPhoto,
      photoAlt: 'Simon in the yellow team shirt in front of the Pitch Corner stage at Bits & Pretzels',
      role: 'Volunteer, Startup Exhibition',
      period: 'Sep 2026',
      description: 'I looked after the startups at the exhibition. I helped them set up their booths, and whenever they needed something, I took care of it. I also supported them with the technical side of their pitches.'
    },
    {
      company: 'DR. JOHANNES HEIDENHAIN GmbH',
      logo: heidenhainLogo,
      logoClass: 'w-44 brightness-0 invert',
      role: "AI Engineer (Intern)",
      period: "Mar 2026 - Apr 2026",
      description: "Developed an AI chatbot for project documentation capable of processing and answering questions based on various file formats, including PDFs, Word documents, PowerPoints, and images (JPEGs).",
      technologies: ["Python", "LangGraph", "Docling", "WSL", "Ollama", "Watchdog", "TypeScript"]
    },
    {
      company: 'DR. JOHANNES HEIDENHAIN GmbH',
      logo: heidenhainLogo,
      logoClass: 'w-44 brightness-0 invert',
      role: "Business Intelligence Intern",
      period: "Sep 2025 - Oct 2025",
      description: "During my internship in the BI department, I worked intensively with Microsoft SQL Server to analyze and evaluate data. I independently created queries, processed data, and performed evaluations for various business processes. Furthermore, I developed a deployment automation process using Jenkins. This script detects changes in a repository and automatically transfers the modified files to the corresponding server, streamlining processes and optimizing data delivery for the team.",
      technologies: ["Python", "Microsoft SQL Server", "Jenkins"]
    },
    {
      company: 'DR. JOHANNES HEIDENHAIN GmbH',
      logo: heidenhainLogo,
      logoClass: 'w-44 brightness-0 invert',
      role: "Enterprise Architecture Management Intern",
      period: "Mar 2025 - Apr 2025",
      description: "During this internship, I analyzed the current visualization of actual and target developments within the EAM tool. I identified the existing usage of capabilities as both entities and attributes. Based on this, I designed a new visualization utilizing the capability entity and intelligent business mapping to accurately represent both developments. Finally, I developed a detailed migration concept outlining the transfer of existing data to the new model, ensuring data integrity and consistency. The practical implementation was achieved by developing Python scripts to create and modify Excel spreadsheets.",
      technologies: ["Python", "LUY"]
    }
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl font-bold text-center mb-12 text-white">
        Experience
      </h2>

      <div className="relative max-w-5xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

        {experiences.map((exp, index) => {
          const isLeft = index % 2 === 0;

          return (
            // On desktop the cards overlap vertically, because neighbours sit on opposite sides
            <div
              key={exp.role}
              className={`relative pl-10 md:w-1/2 ${index > 0 ? 'mt-10 md:-mt-28' : ''} ${isLeft ? 'md:pl-0 md:pr-10' : 'md:ml-auto md:pl-10'}`}
            >
              <div
                className={`rounded-xl border overflow-hidden transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 ${exp.highlight
                  ? 'bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-500/30'
                  : 'bg-gray-800/50 border-gray-700/50'}`}
              >
                {exp.photo && (
                  <img src={exp.photo} alt={exp.photoAlt} className="w-full aspect-[1000/1148] object-cover" loading="lazy" />
                )}
                <div className="p-6">
                  <img src={exp.logo} alt={exp.company} className={`mb-6 ${exp.logoClass}`} />
                  <span className="text-sm text-blue-400 font-medium mb-2 block">{exp.period}</span>
                  <h3 className="text-xl font-bold text-white mb-3">{exp.role}</h3>
                  {exp.subtitle && (
                    <p className="text-blue-300 font-medium -mt-2 mb-3">{exp.subtitle}, {exp.company}</p>
                  )}
                  {exp.description && (
                    <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                  )}
                  {exp.tasks && (
                    <ul className="list-disc pl-5 space-y-2 text-gray-300 leading-relaxed">
                      {exp.tasks.map((task) => <li key={task}>{task}</li>)}
                    </ul>
                  )}
                  {exp.technologies && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium bg-blue-500/10 text-blue-300 rounded-full border border-blue-500/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Timeline dot */}
              <div className={`absolute top-7 left-2 w-4 h-4 -translate-x-1/2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full ring-4 ring-gray-900 z-10 ${isLeft ? 'md:left-full' : 'md:left-0'}`}></div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
