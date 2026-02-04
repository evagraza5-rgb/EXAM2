import aboutBg from "../assets/about.jpeg";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      className="min-h-screen flex items-center px-10 md:px-20 py-24 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${aboutBg})` }}
    >
      {/* Soft Pink Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-600/70 via-purple-700/50 to-pink-500/70"></div>

      <motion.div
        className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center w-full text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="bg-white/10 backdrop-blur-lg rounded-xl p-8 shadow-lg"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.3 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-wide text-pink-200">
            ABOUT ME
          </h2>
          <p className="text-pink-100 leading-relaxed max-w-lg text-lg">
            Hi! I'm Eva, a passionate student exploring the world of graphic
            design and web development. I love creating fun, colorful, and
            creative projects that showcase both style and functionality.  
            I’m always learning new skills and experimenting with modern
            design trends.
          </p>

          <div className="mt-8 text-sm text-pink-200 space-y-1">
            <p>Eva Graza</p>
            <p>evagraza@studentmail.com</p>
            <p>Junior Graphic & Web Design Student</p>
          </div>
        </motion.div>

        {/* Optional Right Column for illustration or image */}
        <motion.div
          className="hidden md:block rounded-xl overflow-hidden shadow-lg"
          initial={{ x: 100, opacity: 0, rotate: 5 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.5 }}
        >
          <img
            src={aboutBg}
            alt="About Eva"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
