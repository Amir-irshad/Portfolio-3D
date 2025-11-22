import { motion } from 'framer-motion';

const Section = ({ children }) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="h-screen w-full flex flex-col justify-center items-start p-10 max-w-5xl mx-auto"
    >
      {children}
    </motion.section>
  );
};

const Overlay = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-screen overflow-y-auto scroll-smooth">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <h1 className="text-2xl font-bold">Aamir Irshad</h1>
        <ul className="flex gap-6">
          <li className="cursor-pointer hover:text-purple-400 transition-colors">Home</li>
          <li className="cursor-pointer hover:text-purple-400 transition-colors">Projects</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <Section>
        <h1 className="text-7xl font-extrabold mb-4">
          THINK <span className="text-purple-400">3D.</span>
        </h1>
        <p className="text-xl opacity-80 max-w-lg">
          I create immersive digital experiences using React, Node js, and a Finance Enthusiast.
        </p>
        <button className="mt-8 px-8 py-3 bg-purple-600 rounded-full hover:bg-purple-700 transition-all font-bold">
          View My Work
        </button>
      </Section>

      {/* Skills Section */}
      <Section>
        <h2 className="text-5xl font-bold mb-10">My Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {["React", "Three.js", "Node.js", "Tailwind", "Next.js", "Blender", "TypeScript", "AWS"].map((skill) => (
            <div key={skill} className="p-6 border border-white/10 bg-white/5 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-all">
              <h3 className="text-xl font-semibold">{skill}</h3>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <Section>
        <h2 className="text-5xl font-bold mb-6">Let's Connect</h2>
        <p className="mb-8 text-lg opacity-80">Ready to start a project? Reach out.</p>
        <form className="w-full max-w-md flex flex-col gap-4">
            <input type="text" placeholder="Name" className="p-4 rounded bg-white/10 border border-white/20 focus:outline-none focus:border-purple-500" />
            <input type="email" placeholder="Email" className="p-4 rounded bg-white/10 border border-white/20 focus:outline-none focus:border-purple-500" />
            <textarea rows="4" placeholder="Message" className="p-4 rounded bg-white/10 border border-white/20 focus:outline-none focus:border-purple-500"></textarea>
            <button className="px-8 py-4 bg-white text-black font-bold rounded hover:bg-gray-200 transition-all">
                Send Message
            </button>
        </form>
      </Section>

      {/* Footer */}
      <footer className="p-6 text-center text-white/40 text-sm">
        &copy; 2025 Aamir Irshad Portfolio.
      </footer>
    </div>
  );
};

export default Overlay;