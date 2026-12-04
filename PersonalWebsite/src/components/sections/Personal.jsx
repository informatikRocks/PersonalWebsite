import marathonImage from "../../assets/Personal/marathon.png";
import tumLogo from "../../assets/Personal/tum.png";

const Personal = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl font-bold text-center mb-12 text-white">
        About Me
      </h2>

      {/* Studium Section */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl border border-blue-500/20 p-8 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <img
                src={tumLogo}
                alt="TUM Logo"
                className="w-24 h-24 object-contain bg-white/10 rounded-xl p-3"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Information Systems (B.Sc.)
              </h3>
              <p className="text-lg text-blue-300 mb-2">
                Technical University of Munich
              </p>
              <p className="text-gray-300">
                5th Semester
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-lg text-gray-300 mb-6">
          Hi! I'm Simon, an Information Systems student at TUM with a passion for modern software development and innovative technologies.
        </p>

        <p className="text-lg text-gray-300 mb-10">
          When I'm not coding, I find balance in movement, books, and new places. I love projects that spark curiosity and break routines.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 items-center">
        <figure className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 shadow-lg">
          <img
            src={marathonImage}
            alt="Marathon Finisher Moment"
            className="w-full h-64 object-contain bg-white"
            loading="lazy"
          />
          <figcaption className="px-6 py-4 text-sm text-gray-300">
            My first (official) marathon – A personal milestone
          </figcaption>
        </figure>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left">
            <h3 className="text-xl font-semibold text-white mb-2">Hobbies & Passions</h3>
            <p className="text-gray-300">
              Endurance gives me structure: I have already run a marathon and am currently training for an Ironman. For my mind, I love quiet evenings with a book, and for my soul, being on the move – new cities, new perspectives, new ideas.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm uppercase tracking-wide text-gray-400">Sports</p>
              <p className="text-white font-medium">Marathon Finisher</p>
              <p className="text-gray-300 text-sm">Goal achieved, eyes forward.</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm uppercase tracking-wide text-gray-400">Next Goal</p>
              <p className="text-white font-medium">Ironman Training</p>
              <p className="text-gray-300 text-sm">Consistency beats motivation.</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm uppercase tracking-wide text-gray-400">Reading</p>
              <p className="text-white font-medium">Non-fiction & Sci-Fi</p>
              <p className="text-gray-300 text-sm">Ideas that stick.</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm uppercase tracking-wide text-gray-400">Travel</p>
              <p className="text-white font-medium">City Trips & Nature</p>
              <p className="text-gray-300 text-sm">Between maps and spontaneity.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center mt-12">
        <p className="text-lg text-gray-300">
          If you want to learn more about my projects or just want to chat, feel free to look around my website or contact me!
        </p>
      </div>
    </section>
  );
};

export default Personal;