import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ReviewForm from "../components/ReviewForm";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  useEffect(() => { const stored = JSON.parse(localStorage.getItem("reviews")) || []; setReviews(stored); }, []);
  const handleAddReview = (review) => { const updated = [review, ...reviews]; setReviews(updated); localStorage.setItem("reviews", JSON.stringify(updated)); };

  return (
    <section className="w-full min-h-screen px-10 md:px-20 py-32 bg-gradient-to-br from-pink-500 via-fuchsia-500 to-pink-600 flex flex-col items-center">
      <motion.div className="w-full max-w-4xl mx-auto bg-white/10 backdrop-blur-md p-12 rounded-3xl shadow-[0_0_30px_rgba(255,20,147,0.6)] flex flex-col items-center">
        <motion.h1 className="text-4xl font-bold mb-8 text-white text-center drop-shadow-[0_0_15px_rgba(255,20,147,0.9)]"
          initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          Reviews
        </motion.h1>

        <motion.div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 mb-12 shadow-[0_0_25px_rgba(255,20,147,0.6)] w-full"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <ReviewForm onAdd={handleAddReview} />
        </motion.div>

        <motion.div className="space-y-6 w-full" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.2 } } }}>
          {reviews.length === 0 ? (
            <p className="text-pink-100 italic text-center drop-shadow-[0_0_10px_rgba(255,20,147,0.7)] w-full">
              No reviews yet. Be the first to leave a review!
            </p>
          ) : (
            reviews.map((r) => (
              <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.03, y: -2 }} transition={{ type: "spring", stiffness: 120 }}>
                <div className="block p-5 bg-white/20 backdrop-blur-xl rounded-2xl hover:bg-white/30 text-white transition shadow-[0_0_20px_rgba(255,20,147,0.6)] hover:shadow-[0_0_30px_rgba(255,20,147,0.8)] w-full">
                  <h2 className="text-xl font-semibold drop-shadow-[0_0_10px_rgba(255,20,147,0.9)]">{r.name}</h2>
                  <p className="text-white/80 drop-shadow-[0_0_8px_rgba(255,20,147,0.7)]">{r.comment}</p>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Reviews;
