import { useState } from "react";

const ReviewForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onAdd({ id: Date.now(), name, comment });
    setName("");
    setComment("");
  };

  return (
    <form onSubmit={submit} className="space-y-4 max-w-md">
      <input
        className="w-full bg-slate-900 border border-slate-700 p-3 rounded text-white"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <textarea
        className="w-full bg-slate-900 border border-slate-700 p-3 rounded text-white"
        placeholder="Leave a comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />
      <button className="px-6 py-2 bg-sky-600 text-white rounded hover:bg-sky-700 transition">
        Submit Review
      </button>
    </form>
  );
};

export default ReviewForm;
