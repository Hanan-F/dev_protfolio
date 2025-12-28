import { useEffect, useState } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm{' '}
            <span className="text-gradient glow">Your Name</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 mb-8 font-light">
            Developer · Designer · Problem Solver
          </p>
          
          <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            I craft digital experiences that blend elegant code with thoughtful design.
            Passionate about building tools that make a difference.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="#projects"
              className="px-8 py-3 bg-accent hover:bg-sky-600 text-white rounded-lg font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/50"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-slate-700 hover:border-accent text-slate-200 rounded-lg font-medium transition-all hover:scale-105"
            >
              Get in Touch
            </a>
          </div>
        </div>
        
        <div
          className={`mt-20 transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <a href="#about" className="inline-block animate-bounce">
            <svg
              className="w-6 h-6 text-accent"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
