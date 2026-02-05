import { useState } from "react";

const ReviewForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !comment) return;
    onAdd({ id: Date.now(), name, comment });
    setName(""); setComment("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)}
        className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-white/70 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-[0_0_15px_rgba(255,20,147,0.6)]" />
      <textarea placeholder="Leave a Comment" value={comment} onChange={(e) => setComment(e.target.value)} rows={4}
        className="w-full p-4 rounded-xl bg-white/20 text-white placeholder-white/70 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-[0_0_15px_rgba(255,20,147,0.6)]" />
      <button type="submit" className="self-center px-8 py-3 bg-pink-400 text-white font-semibold rounded-xl hover:bg-pink-500 hover:shadow-[0_0_25px_rgba(255,20,147,0.8)] transition">
        Submit
      </button>
    </form>
  );
};

export default ReviewForm;
