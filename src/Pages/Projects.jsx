import { motion } from "framer-motion";

const projects = [
  { 
    title: "My Portfolio", 
    desc: "A colorful and cute portfolio to showcase my web design and coding skills." 
  },
  { 
    title: "Task Buddy App", 
    desc: "A fun to-do app to help students stay organized with their daily tasks." 
  },
  { 
    title: "Landing Page Design", 
    desc: "A pastel-themed, responsive landing page made for a student project." 
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { type: "spring", stiffness: 120, damping: 15, duration: 0.8 } 
  },
  hover: { 
    scale: 1.05, 
    y: -5, 
    boxShadow: "0px 15px 25px rgba(255,182,193,0.35)", // soft pink glow
    transition: { type: "spring", stiffness: 150, damping: 10 } 
  },
};

const Projects = () => {
  return (
    <section className="px-10 md:px-20 py-32 max-w-6xl mx-auto 
      bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 rounded-3xl shadow-xl">
      
      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-12 text-pink-600 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My Projects
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.2 } } }}
      >
        {projects.map((p) => (
          <motion.div
            key={p.title}
            className="bg-white/30 backdrop-blur-md border border-pink-200 p-6 rounded-2xl text-center text-pink-800 shadow-md cursor-pointer hover:shadow-lg"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            <h3 className="text-xl md:text-2xl font-semibold mb-3">{p.title}</h3>
            <p className="text-pink-700/80">{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
