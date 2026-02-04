import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const linkClass = ({ isActive }) =>
  isActive
    ? "text-pink-400 font-semibold border-b-2 border-pink-400 pb-1"
    : "text-pink-200 hover:text-pink-400 transition";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-50 flex justify-between items-center px-10 md:px-20 py-6 bg-pink-900/70 backdrop-blur-md shadow-lg"
    >
      <motion.h1
        className="text-2xl font-extrabold text-pink-300 tracking-widest"
        whileHover={{ scale: 1.1, color: "#f9a8d4" }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        EVAAAAAAA
      </motion.h1>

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
