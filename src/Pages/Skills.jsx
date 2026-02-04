import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-pink-400 text-4xl mx-auto mb-2" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-purple-400 text-4xl mx-auto mb-2" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-300 text-4xl mx-auto mb-2" /> },
  { name: "React", icon: <FaReact className="text-sky-300 text-4xl mx-auto mb-2" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-pink-200 text-4xl mx-auto mb-2" /> },
  { name: "Git", icon: <FaGitAlt className="text-orange-300 text-4xl mx-auto mb-2" /> },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { type: "spring", stiffness: 120, damping: 15, duration: 0.8 } 
  },
  hover: { 
    scale: 1.1, 
    y: -8, 
    boxShadow: "0px 15px 25px rgba(255,192,203,0.35)", // soft pink shadow
    transition: { type: "spring", stiffness: 150, damping: 10 } 
  },
};

const Skills = () => {
  return (
    <section className="px-10 md:px-20 py-32 max-w-6xl mx-auto 
      bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 rounded-3xl shadow-xl">
      
      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-12 text-pink-600 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My Skills
      </motion.h2>

      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 gap-8"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.2 } } }}
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            className="bg-white/30 backdrop-blur-md border border-pink-200 p-6 rounded-2xl text-center text-pink-800 shadow-md cursor-pointer hover:shadow-lg"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            {skill.icon}
            <span className="block mt-2 font-semibold text-lg">{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
