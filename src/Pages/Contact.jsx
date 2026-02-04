import { motion } from "framer-motion";
import { MdOutlineEmail } from "react-icons/md";
import { AiFillHeart } from "react-icons/ai";
import { GiSparkles } from "react-icons/gi";

const Contact = () => {
  const contacts = [
    {
      icon: <MdOutlineEmail className="text-pink-500 text-2xl" />,
      label: "eva.graza@gmail.com",
      link: "mailto:eva.graza@gmail.com",
    },
    {
      icon: <AiFillHeart className="text-pink-400 text-2xl" />,
      label: "github.com/EvaGraza",
      link: "https://github.com/EvaGraza",
    },
    {
      icon: <GiSparkles className="text-purple-400 text-2xl" />,
      label: "linkedin.com/in/EvaGraza",
      link: "https://linkedin.com/in/EvaGraza",
    },
  ];

  return (
    <section className="px-10 md:px-20 py-32 max-w-3xl mx-auto bg-gradient-to-b from-pink-50 via-pink-100 to-purple-50 rounded-3xl shadow-lg">
      <motion.h2
        className="text-4xl font-bold mb-12 text-pink-600 text-center"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        Contact Me
      </motion.h2>

      <motion.div
        className="flex flex-col gap-6 text-pink-500 text-lg"
        initial="hidden"
        animate="visible"
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.2 } } }}
      >
        {contacts.map((c, idx) => (
          <motion.a
            key={idx}
            href={c.link}
            target={c.link.includes("mailto") ? "_self" : "_blank"}
            className="flex items-center gap-4 bg-white/30 backdrop-blur-md p-4 rounded-xl shadow-md hover:bg-pink-100/70 transition cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1, y: -5, rotate: [0, 5, -5, 0] }}
            transition={{ type: "spring", stiffness: 120, damping: 10 }}
          >
            {c.icon}
            <span className="hover:text-pink-700 transition">{c.label}</span>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
};

export default Contact;
