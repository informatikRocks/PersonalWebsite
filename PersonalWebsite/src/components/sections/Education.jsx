import tumLogo from '../../assets/Personal/tum.png';

const Education = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl font-bold text-center mb-12 text-white">
        Education
      </h2>

      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl border border-blue-500/20 p-8 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <img
                src={tumLogo}
                alt="TUM Logo"
                className="w-24 h-24 object-contain bg-white rounded-xl"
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
    </section>
  );
};

export default Education;
