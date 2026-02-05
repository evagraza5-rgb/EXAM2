import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-pink-400 text-4xl" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-purple-400 text-4xl" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-300 text-4xl" /> },
  { name: "React", icon: <FaReact className="text-sky-300 text-4xl" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-pink-300 text-4xl" /> },
  { name: "Git", icon: <FaGitAlt className="text-orange-300 text-4xl" /> },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
  hover: { scale: 1.08, rotate: 2, y: -6, boxShadow: "0 0 35px 10px rgba(255,20,147,0.8)" },
};

const Skills = () => (
  <section className="w-full min-h-screen px-10 md:px-20 py-32 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-pink-600 flex items-center">
    <motion.div className="w-full max-w-6xl mx-auto bg-white/10 backdrop-blur-md p-12 rounded-3xl shadow-[0_0_30px_rgba(255,20,147,0.6)]">
      <motion.h2 className="text-4xl md:text-5xl font-bold mb-12 text-white text-center drop-shadow-[0_0_15px_rgba(255,20,147,0.9)]"
        initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        My Skills
      </motion.h2>

      <motion.div className="grid grid-cols-2 md:grid-cols-3 gap-8" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
        {skills.map((skill) => (
          <motion.div key={skill.name} className="bg-white/20 backdrop-blur-md p-6 rounded-2xl text-center text-white shadow-md cursor-pointer"
            variants={cardVariants} initial="hidden" animate="visible" whileHover="hover">
            {skill.icon}
            <p className="mt-3 font-semibold text-lg">{skill.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default Skills;
