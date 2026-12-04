import Experience from './components/sections/Experience'
import Education from './components/sections/Education'
import Projects from './components/sections/Projects'
import Technologies from './components/sections/Technologies'
import Personal from './components/sections/Personal'
import Contact from './components/sections/Contact'
import portrait from './assets/Personal/simon.jpg'
import { GITHUB_URL, LINKEDIN_URL } from './links'

const headerLink = 'font-medium text-white underline decoration-red-400 decoration-2 underline-offset-8 hover:text-red-400 transition-colors'

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="mx-auto flex max-w-5xl flex-col items-start gap-8 px-6 pt-12 pb-8 md:flex-row md:items-center md:gap-12 md:pt-20">
        <img
          src={portrait}
          alt="Portrait of Simon"
          className="h-32 w-32 flex-shrink-0 rounded-full object-cover md:h-48 md:w-48"
        />
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Hello, I'm <span className="text-red-400">Simon</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            I'm an AI and Backend Engineer on the founding team at Claid, where we build software for insolvency professionals. I also study Information Systems at TUM. Outside of work, I'm training for an Ironman.
          </p>
          <div className="mt-8 flex gap-8">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={headerLink}>LinkedIn</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={headerLink}>GitHub</a>
          </div>
        </div>
      </header>

      <Experience />
      <Education />
      <Projects />
      <Technologies />
      <Personal />
      <Contact />
    </div>
  )
}

export default App
