import { motion } from "framer-motion";
import { MdOutlineEmail } from "react-icons/md";
import { AiFillHeart } from "react-icons/ai";
import { GiSparkles } from "react-icons/gi";

const contacts = [
  { icon: <MdOutlineEmail className="text-pink-500 text-2xl" />, label: "eva.graza@gmail.com", link: "mailto:eva.graza@gmail.com" },
  { icon: <AiFillHeart className="text-pink-400 text-2xl" />, label: "github.com/EvaGraza", link: "https://github.com/EvaGraza" },
  { icon: <GiSparkles className="text-purple-400 text-2xl" />, label: "linkedin.com/in/EvaGraza", link: "https://linkedin.com/in/EvaGraza" },
];

const Contact = () => (
  <section className="w-full min-h-screen px-10 md:px-20 py-32 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-pink-600 flex items-center">
    <motion.div className="w-full max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-12 rounded-3xl shadow-[0_0_30px_rgba(255,20,147,0.6)]">
      <motion.h2 className="text-4xl font-bold mb-12 text-white text-center drop-shadow-[0_0_15px_rgba(255,20,147,0.9)]"
        initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        Contact Me
      </motion.h2>

      <motion.div className="flex flex-col gap-6" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.15 } } }}>
        {contacts.map((c, idx) => (
          <motion.a key={idx} href={c.link} target={c.link.includes("mailto") ? "_self" : "_blank"}
            className="flex items-center gap-4 bg-white/20 backdrop-blur-md p-5 rounded-xl text-white shadow-md hover:shadow-[0_0_25px_rgba(255,20,147,0.8)] transition"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.05, y: -4 }}>
            {c.icon}
            <span className="font-medium">{c.label}</span>
          </motion.a>
        ))}
      </motion.div>
    </motion.div>
  </section>
);

export default Contact;
