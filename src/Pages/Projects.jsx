import { motion } from "framer-motion";

const projects = [
  { title: "My Portfolio", desc: "A colorful and cute portfolio to showcase my web design and coding skills." },
  { title: "Task Buddy App", desc: "A fun to-do app to help students stay organized with their daily tasks." },
  { title: "Landing Page Design", desc: "A pastel-themed, responsive landing page made for a student project." },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 120, damping: 15 } },
  hover: { scale: 1.06, y: -5, rotate: 1, boxShadow: "0 0 45px 12px rgba(255,20,147,0.8)", transition: { type: "spring", stiffness: 150, damping: 10 } },
};

const Projects = () => (
  <section className="w-full min-h-screen px-10 md:px-20 py-32 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-pink-600 flex items-center">
    <motion.div className="w-full max-w-6xl mx-auto bg-white/10 backdrop-blur-md p-12 rounded-3xl shadow-[0_0_30px_rgba(255,20,147,0.6)]">
      <motion.h2 className="text-4xl md:text-5xl font-bold mb-12 text-white text-center drop-shadow-[0_0_15px_rgba(255,20,147,0.9)]"
        initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        My Projects
      </motion.h2>

      <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.2 } } }}>
        {projects.map((p) => (
          <motion.div key={p.title} className="bg-white/20 backdrop-blur-md border border-pink-400 p-6 rounded-2xl text-center text-white shadow-md cursor-pointer hover:shadow-[0_0_45px_12px_rgba(255,20,147,0.8)]"
            variants={cardVariants} initial="hidden" animate="visible" whileHover="hover">
            <h3 className="text-xl md:text-2xl font-semibold mb-3 drop-shadow-[0_0_10px_rgba(255,20,147,0.8)]">{p.title}</h3>
            <p className="text-white/80">{p.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default Projects;
