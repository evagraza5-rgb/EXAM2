import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const linkClass = ({ isActive }) =>
  isActive
    ? "text-pink-300 font-semibold border-b-2 border-pink-300 pb-1"
    : "text-pink-100 hover:text-pink-300 transition";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="
        fixed top-0 w-full z-50
        flex justify-between items-center
        px-10 md:px-20 py-6
        bg-gradient-to-r from-purple-900/80 via-fuchsia-900/70 to-purple-900/80
        backdrop-blur-xl
        border-b border-pink-300/20
      "
    >
      {/* LOGO / NAME */}
      <motion.h1
        className="text-2xl font-extrabold tracking-widest text-pink-300"
        whileHover={{
          scale: 1.1,
          textShadow: "0 0 12px rgba(236,72,153,0.9)",
        }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        EVAAAAAAA
      </motion.h1>

      {/* LINKS */}
      <div className="flex gap-8 text-sm">
        {["/", "/about", "/skills", "/projects", "/reviews", "/contact"].map(
          (path, idx) => (
            <NavLink key={idx} to={path} className={linkClass}>
              {["Home", "About", "Skills", "Projects", "Reviews", "Contact"][idx]}
            </NavLink>
          )
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
