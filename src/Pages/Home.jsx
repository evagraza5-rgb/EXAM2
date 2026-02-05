import { FaCode, FaUserTie, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";
import homeBg from "../assets/home.gif";
import profileImg from "../assets/profile.jpg"; // 🔴 lagay ka ng image mo dito

const Home = () => {
  return (
    <section
      className="min-h-screen flex items-center px-10 md:px-20 bg-cover bg-center relative overflow-hidden"
      style={{ backgroundImage: `url(${homeBg})` }}
    >
      {/* NEON ANIMATED GRADIENT OVERLAY */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-pink-600/80 via-fuchsia-700/70 to-purple-700/80"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "300% 300%" }}
      />

      {/* DARK GLASS OVERLAY */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      {/* CONTENT */}
      <motion.div
        className="relative z-10 max-w-3xl text-center mx-auto text-pink-100"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* PROFILE IMAGE */}
        <motion.img
          src={profileImg}
          alt="Eva Graza"
          className="
            w-40 h-40 mx-auto mb-6
            rounded-full object-cover
            border-4 border-pink-300
            shadow-[0_0_40px_rgba(236,72,153,0.9)]
          "
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          whileHover={{
            scale: 1.08,
            boxShadow: "0 0 70px rgba(236,72,153,1)",
          }}
        />

        {/* ROLE */}
        <p className="tracking-widest uppercase text-sm drop-shadow-md text-pink-300">
          Graphic Designer
        </p>

        {/* NAME */}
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
          <motion.a
            href="https://github.com/evagraza5-rgb"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            whileHover={{ scale: 1.3, rotate: 5 }}
            className="hover:text-pink-400 transition"
          >
            <FaCode className="text-3xl" />
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/lady"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.3, rotate: -5 }}
            className="hover:text-pink-400 transition"
          >
            <FaUserTie className="text-3xl" />
          </motion.a>

          <motion.a
            href="mailto:ladylynmaninang21@gmail.com"
            aria-label="Email"
            whileHover={{ scale: 1.3 }}
            className="hover:text-pink-400 transition"
          >
            <FaHeart className="text-3xl" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
