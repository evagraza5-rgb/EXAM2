import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

const ReviewDetails = () => {
  const { id } = useParams();
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const review = reviews.find((r) => r.id.toString() === id);

  if (!review) {
    return (
      <section className="px-10 md:px-20 py-32 max-w-3xl mx-auto text-center">
        <p className="text-pink-400 italic text-lg">Oops! Review not found. 💔</p>
      </section>
    );
  }

  return (
    <section className="px-10 md:px-20 py-32 max-w-3xl mx-auto bg-gradient-to-b from-pink-50 via-pink-100 to-purple-50 rounded-3xl shadow-lg">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 15 }}
        className="p-8 bg-white/30 backdrop-blur-md rounded-2xl shadow-md"
      >
        <h2 className="text-3xl font-bold mb-4 text-pink-600 text-center">{review.name}</h2>
        <p className="text-pink-400 text-center">{review.comment}</p>
      </motion.div>
    </section>
  );
};

export default ReviewDetails;
