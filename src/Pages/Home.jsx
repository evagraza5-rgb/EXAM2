import { FaCode, FaUserTie, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import homeBg from "../assets/home.jpeg";

const Home = () => {
  return (
    <section
      className="min-h-screen flex items-center px-10 md:px-20 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${homeBg})` }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-900/90 via-purple-900/70 to-pink-900/90"></div>

      {/* CONTENT */}
      <motion.div
        className="relative z-10 max-w-3xl text-center mx-auto text-pink-100"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="tracking-widest uppercase text-sm drop-shadow-md text-pink-300">
          Graphic Designer
        </p>

        <motion.h1
          className="mt-4 text-6xl md:text-7xl font-extrabold leading-tight drop-shadow-xl"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          EVA <br />
          <span className="text-pink-300 drop-shadow-lg">GRAZA</span>
        </motion.h1>

        {/* SOCIAL ICONS */}
        <motion.div
          className="flex justify-center gap-8 mt-12 text-pink-300 drop-shadow-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href="https://github.com/evagraza5-rgb"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-pink-400 transition transform hover:scale-110"
          >
            <FaCode className="text-3xl" />
          </a>
          <a
            href="https://linkedin.com/in/lady"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-pink-400 transition transform hover:scale-110"
          >
            <FaUserTie className="text-3xl" />
          </a>
          <a
            href="mailto:ladylynmaninang21@gmail.com"
            aria-label="Email"
            className="hover:text-pink-400 transition transform hover:scale-110"
          >
            <FaHeart className="text-3xl" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
