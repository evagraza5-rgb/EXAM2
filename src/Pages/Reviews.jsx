import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ReviewForm from "../components/ReviewForm";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(stored);
  }, []);

  const handleAddReview = (review) => {
    const updated = [review, ...reviews];
    setReviews(updated);
    localStorage.setItem("reviews", JSON.stringify(updated));
  };

  return (
    <section className="px-10 md:px-20 pt-32 pb-12 max-w-4xl mx-auto bg-gradient-to-b from-pink-50 via-pink-100 to-purple-50 rounded-3xl shadow-lg">
      <motion.h1
        className="text-4xl font-bold mb-8 text-pink-600 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Reviews
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <ReviewForm onAdd={handleAddReview} />
      </motion.div>

      <motion.div
        className="mt-12 space-y-6"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {reviews.length === 0 ? (
          <p className="text-pink-400 italic text-center">No reviews yet. Be the first to leave one! 💖</p>
        ) : (
          reviews.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03, y: -2 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              <Link
                to={`/reviews/${r.id}`}
                className="block p-5 bg-white/30 backdrop-blur-md rounded-2xl hover:bg-pink-100/70 transition shadow-md"
              >
                <h2 className="text-xl font-semibold text-pink-600">{r.name}</h2>
                <p className="text-pink-400 truncate">{r.comment}</p>
              </Link>
            </motion.div>
          ))
        )}
      </motion.div>
    </section>
  );
};

export default Reviews;
