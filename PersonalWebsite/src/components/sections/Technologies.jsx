import reactLogo from '../../assets/technologies/react.svg';
import pythonLogo from '../../assets/technologies/python.png';
import javaLogo from '../../assets/technologies/java.jpg';
import swiftLogo from '../../assets/technologies/swift.png';
import pytorchLogo from '../../assets/technologies/pytorch.png';
import fastapiLogo from '../../assets/technologies/fastapi.jpg';
import dockerLogo from '../../assets/technologies/docker.png';
import tailwind from  '../../assets/technologies/tailwind.png';
import spring from '../../assets/technologies/spring.png';
import gitlogo from '../../assets/technologies/git.png';
import langchain from '../../assets/technologies/langchain.png';
import langgraph from '../../assets/technologies/langgraph.svg';
import postgresqlLogo from '../../assets/technologies/postgresql.svg';
import sqlalchemyLogo from '../../assets/technologies/sqlalchemy.svg';
import redisLogo from '../../assets/technologies/redis.svg';
import typescriptLogo from '../../assets/technologies/typescript.svg';
import awsLogo from '../../assets/technologies/aws.svg';
import sentryLogo from '../../assets/technologies/sentry.svg';
import claudeLogo from '../../assets/agents/claude.png';
import codexLogo from '../../assets/agents/codex.svg';
import paradevLogo from '../../assets/agents/paradev.png';

const Technologies = () => {
  const technologies = [
    { name: 'Python', logo: pythonLogo },
    { name: 'FastAPI', logo: fastapiLogo },
    { name: 'PostgreSQL', logo: postgresqlLogo },
    { name: 'SQLAlchemy', logo: sqlalchemyLogo },
    { name: 'Redis', logo: redisLogo },
    { name: 'AWS', logo: awsLogo },
    { name: 'LangChain', logo: langchain },
    { name: 'LangGraph', logo: langgraph },
    { name: 'PyTorch', logo: pytorchLogo },
    { name: 'Docker', logo: dockerLogo },
    { name: 'Git', logo: gitlogo },
    { name: 'Sentry', logo: sentryLogo },
    { name: 'React', logo: reactLogo },
    { name: 'TypeScript', logo: typescriptLogo },
    { name: 'Tailwind CSS', logo: tailwind },
    { name: 'Java', logo: javaLogo },
    { name: 'Spring Boot', logo: spring },
    { name: 'Swift', logo: swiftLogo }
  ];

  const agents = [
    { name: 'Claude Code', logo: claudeLogo },
    { name: 'Paradev', logo: paradevLogo },
    { name: 'Codex', logo: codexLogo }
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="text-3xl font-bold text-center mb-12 text-white">
        Technologies
      </h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="mb-3 w-16 h-16 flex items-center justify-center bg-white">
              <img 
                src={tech.logo} 
                alt={`${tech.name} Logo`}
                className="w-full h-full object-contain"
                style={{ backgroundColor: 'transparent' }}
              />
            </div>
            <p className="text-sm font-medium text-gray-700 text-center">
              {tech.name}
            </p>
          </div>
        ))}
      </div>

      <h3 className="text-2xl font-bold text-center mt-16 mb-8 text-white">
        Agentic AI Setup
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {agents.map((agent) => (
          <div
            key={agent.name}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="mb-3 w-full h-24 flex items-center justify-center">
              <img src={agent.logo} alt={`${agent.name} Logo`} className="w-full h-full object-contain" />
            </div>
            <p className="text-sm font-medium text-gray-700 text-center">
              {agent.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Technologies;
