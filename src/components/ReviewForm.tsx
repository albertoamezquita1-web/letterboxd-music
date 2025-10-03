"use client";

import { useState } from "react";

export default function ReviewForm({ releaseId }: { releaseId: string }) {
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          releaseId,
          author: author || "Anonymous",
          rating,
          body,
        }),
      });

      if (response.ok) {
        // Reset form
        setAuthor("");
        setRating(5);
        setBody("");
        alert("Review added successfully!");
        // In a real app, you'd refresh the reviews list here
      }
    } catch (error) {
      console.error("Failed to submit review:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      <h3 className="font-semibold">Add a Review</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Name (optional)</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="Your name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Rating</label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value={5}>⭐️⭐️⭐️⭐️⭐️ (5)</option>
          <option value={4}>⭐️⭐️⭐️⭐️ (4)</option>
          <option value={3}>⭐️⭐️⭐️ (3)</option>
          <option value={2}>⭐️⭐️ (2)</option>
          <option value={1}>⭐️ (1)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Review</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          placeholder="What did you think of this album?"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}
