import { useState } from 'react';

function GiveReviews({ onNotify }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  // Post-submission disabling behaviour: once submitted, the form is disabled.
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitted) return;
    setSubmitted(true);
    onNotify('Thank you for your review!');
  };

  return (
    <div className="give-reviews">
      <h3>Leave a Review</h3>
      <form className="review-form" onSubmit={handleSubmit}>
        <label htmlFor="review-name">Your Name</label>
        <input
          id="review-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={submitted}
          required
        />

        <label htmlFor="review-rating">Rating</label>
        <select
          id="review-rating"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          disabled={submitted}
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} star{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>

        <label htmlFor="review-comment">Comment</label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={submitted}
          rows={4}
        />

        <button
          type="submit"
          className="btn-primary"
          disabled={submitted}
        >
          {submitted ? 'Review Submitted' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
}

export default GiveReviews;
